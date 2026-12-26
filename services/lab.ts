/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { GoogleGenAI, Type, type GenerateContentParameters } from '@google/genai';
import { randomInt } from 'node:crypto';
import type { Pokemon } from '../src/types/pokemon.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 60000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('⚠️ GEMINI_API_KEY is not configured in environment variables.');
}

// Circuit breaker for Gemini API
let geminiCoolDownUntil = 0;

function isGeminiAvailable(): boolean {
  if (!ai) return false;
  if (Date.now() < geminiCoolDownUntil) {
    return false; // Skip Gemini temporarily to avoid slow failing requests
  }
  return true;
}

function errorText(err: unknown) {
  return err instanceof Error ? err.message : String(err);
}
function handleGeminiError(err: unknown) {
  const errMsg = errorText(err);
  if (
    errMsg.includes('429') ||
    errMsg.includes('RESOURCE_EXHAUSTED') ||
    errMsg.includes('quota') ||
    errMsg.includes('Quota')
  ) {
    console.warn('⚠️ Gemini API Quota exceeded. Cooling down for 60 seconds.');
    geminiCoolDownUntil = Date.now() + 60 * 1000; // 1 minute cool down
  } else if (
    errMsg.includes('503') ||
    errMsg.includes('UNAVAILABLE') ||
    errMsg.includes('high demand') ||
    errMsg.includes('ECONNRESET') ||
    errMsg.includes('fetch failed')
  ) {
    console.warn(
      '⚠️ Gemini API Service unavailable (503 / ECONNRESET / fetch failed). Cooling down for 30 seconds.',
    );
    geminiCoolDownUntil = Date.now() + 30 * 1000; // 30 seconds cool down
  }
}

async function generateContentWithRetry(params: GenerateContentParameters, maxRetries = 3) {
  if (!ai) {
    throw new Error('Gemini API is not configured.');
  }
  if (!isGeminiAvailable()) {
    throw new Error('Gemini API is currently cooling down due to rate limit or service unavailability.');
  }

  let delay = 1000; // start with 1s delay
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent(params);
      return response;
    } catch (err) {
      const errMsg = errorText(err);
      console.warn('Gemini request failed, attempt', attempt, 'of', maxRetries);

      // If it's a client error like invalid API key, incorrect schema, or bad parameters, do not retry
      const isClientError =
        errMsg.includes('400') || errMsg.includes('INVALID_ARGUMENT') || errMsg.includes('API key not valid');
      if (isClientError && !errMsg.includes('quota') && !errMsg.includes('Quota')) {
        handleGeminiError(err);
        throw err;
      }

      // Check if we have reached the max retries or if it's not a retryable error
      if (attempt === maxRetries || /429|quota|RESOURCE_EXHAUSTED|AbortError|timeout/i.test(errMsg)) {
        handleGeminiError(err);
        throw err;
      }

      // Wait with exponential backoff before retrying
      console.log(`[Gemini API] Waiting ${delay}ms before retrying...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2; // exponential backoff
    }
  }
  throw Error('No response');
}

// Never return SDK error bodies or user prompts to callers.
function unavailable(res: express.Response) {
  res.status(503).json({ error: '实验室暂时无法获取有效结果，请稍后重试。' });
}
function hasText(value: unknown): value is string {
  return typeof value === 'string' && !!value.trim();
}
type Profile = Pick<Pokemon, 'id' | 'name' | 'nameEn' | 'ability' | 'stats' | 'types' | 'isCustom'> &
  Partial<Pokemon>;
function isProfile(value: unknown): value is Profile {
  if (!value || typeof value !== 'object') return false;
  const p = value as Partial<Profile>;
  return (
    Number.isSafeInteger(p.id) &&
    hasText(p.name) &&
    hasText(p.nameEn) &&
    hasText(p.ability) &&
    Array.isArray(p.types) &&
    p.types.length > 0 &&
    p.types.length <= 2 &&
    p.types.every(hasText) &&
    !!p.stats &&
    (['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'] as const).every((k) =>
      Number.isFinite(p.stats?.[k]),
    )
  );
}
function generated(text: string) {
  const { name, nameEn, types, stats, height, weight, ability, description } = JSON.parse(text);
  const profile = {
    id: -randomInt(1000, 2 ** 46),
    name,
    nameEn,
    types,
    stats,
    height,
    weight,
    ability,
    description,
    isCustom: true,
  };
  if (!isProfile(profile) || !Number.isFinite(height) || !Number.isFinite(weight) || !hasText(description))
    throw Error('Invalid generated profile');
  return profile;
}
function validTurn(t: unknown): t is { sender: 'user' | 'oak'; text: string } {
  if (!t || typeof t !== 'object') return false;
  const row = t as { sender?: unknown; text?: unknown };
  return (row.sender === 'user' || row.sender === 'oak') && hasText(row.text);
}

export const lab = express();
lab.use(express.json({ limit: '1mb' }));
lab.use(((err, _req, res, _next) => {
  const status = err?.status === 413 ? 413 : 400;
  res.status(status).json({ error: status === 413 ? '请求内容过大。' : '请求格式无效。' });
}) satisfies express.ErrorRequestHandler);
lab.get('/api/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ status: 'ok', hasGeminiKey: !!ai });
});
// API Route - Professor Oak Chat
lab.post('/api/oak', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: '尚未配置实验室的 Gemini 密钥。',
      });
    }

    const { message, history = [] } = req.body ?? {};
    if (!hasText(message) || !Array.isArray(history) || !history.every(validTurn)) {
      return res.status(400).json({ error: '请输入问题并检查聊天记录格式。' });
    }

    // Convert history to Gemini chat format
    const chatHistory = history.slice(-6).map((h) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }],
    }));

    // Create system instruction for Professor Oak
    const systemInstruction = `你是《精灵宝可梦》（神奇宝贝）里广受尊敬的“大木博士”（Professor Oak）。
你性格和蔼、充满智慧、风趣幽默，对宝可梦有着极其深厚的研究。
你应当用中文来回答问题，语气要符合老学者、大木博士的口吻（常以“噢！是你啊！”、“哈哈，这真是个有趣的问题！”、“根据我的研究……”等作为语气助词）。
你可以给训练家提供关于属性克制、配招阵容、宝可梦生态和历史等专业、有趣、实用的战术建议。
请保持简明扼要，且内容一定要专业、严谨。`;

    const response = await generateContentWithRetry({
      model: 'gemini-3.5-flash',
      contents: [...chatHistory, { role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text;
    if (!hasText(reply)) return unavailable(res);
    res.json({ reply });
  } catch {
    unavailable(res);
  }
});

// API Route - Fakemon Generator (Structured JSON Output)
lab.post('/api/fakemon', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: '尚未配置实验室的 Gemini 密钥。',
      });
    }

    const { prompt } = req.body ?? {};
    if (!hasText(prompt)) {
      return res.status(400).json({ error: '请填写创意描述。' });
    }

    const systemInstruction = `You are a master Pokemon designer. You invent highly creative, balanced, and thematic fan-made Pokémon ("Fakemon") based on user suggestions.
Generate a brand-new Pokemon based on the user's description.
Strictly adhere to the requested schema. Make sure the Pokemon has accurate properties:
- The stats (hp, attack, defense, spAtk, spDef, speed) should be logical and balance out to a total of around 300 to 600 (typical of standard Pokemon).
- Height and weight should fit the description.
- Types must be chosen from standard Pokemon types in English. Use at most 2 types.
- The Chinese name and description must be exceptionally creative, high-quality, and capture the iconic Pokemon pokedex style.`;

    const response = await generateContentWithRetry({
      model: 'gemini-3.5-flash',
      contents: `Create a customized Pokemon based on this design concept: ${prompt}`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: 'Creative Chinese name of the Pokemon (e.g. 炽炎夜蝠)' },
            nameEn: { type: Type.STRING, description: 'Creative English name of the Pokemon (e.g. Pyrobat)' },
            types: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                'List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy',
            },
            stats: {
              type: Type.OBJECT,
              properties: {
                hp: { type: Type.INTEGER, description: 'Base HP (30-150)' },
                attack: { type: Type.INTEGER, description: 'Base Attack (30-150)' },
                defense: { type: Type.INTEGER, description: 'Base Defense (30-150)' },
                spAtk: { type: Type.INTEGER, description: 'Base Special Attack (30-150)' },
                spDef: { type: Type.INTEGER, description: 'Base Special Defense (30-150)' },
                speed: { type: Type.INTEGER, description: 'Base Speed (30-150)' },
              },
              required: ['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'],
            },
            height: { type: Type.NUMBER, description: 'Height in meters' },
            weight: { type: Type.NUMBER, description: 'Weight in kilograms' },
            ability: {
              type: Type.STRING,
              description:
                'Name and description of its primary ability in Chinese (e.g. 烈火缠绕: 受到物理攻击时会让对手陷入灼伤状态。)',
            },
            description: {
              type: Type.STRING,
              description:
                'An immersive Pokédex-style lore description of its behavior and environment in Chinese (at least 2-3 sentences).',
            },
          },
          required: ['name', 'nameEn', 'types', 'stats', 'height', 'weight', 'ability', 'description'],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Empty response from model');
    }

    res.json(generated(responseText));
  } catch {
    unavailable(res);
  }
});

// API Route - Pokemon Fusion Generator (Structured JSON Output)
lab.post('/api/pokemon-fuse', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: '尚未配置实验室的 Gemini 密钥。',
      });
    }

    const { pokemonA, pokemonB } = req.body ?? {};
    if (!isProfile(pokemonA) || !isProfile(pokemonB)) {
      return res.status(400).json({ error: '请提供两份完整的宝可梦资料。' });
    }

    const systemInstruction = `You are a master Pokemon scientist working in Professor Oak's research lab. You specialize in the revolutionary, theoretical field of Pokemon Fusion (合体/融合).
Your task is to take two existing Pokemon and generate a new, fused Pokemon ("Fukemon" or "Fused Pokemon") that inherits properties from both parents in a creative, biologically themed way:
- The stats (hp, attack, defense, spAtk, spDef, speed) must be a logical blend of the two parents, typically averaging their values or slightly higher to show the power of synergy (fusion bonus +10 to +20 total stats).
- The fused height and weight should be a logical combination or intermediate.
- The dual types must be logically selected from the parents' types (e.g., if Charizard (Fire/Flying) and Blastoise (Water) fuse, it could be Fire/Water or Water/Flying).
- The Chinese name and English name must be a clever portmanteau/fusion of the parents' names (e.g., Charizard + Blastoise -> "喷火水箭龟" or "妙蛙皮卡丘").
- The primary ability must be a creative combined or hybrid ability name and description in Chinese (e.g. "猛火雨盘: 拥有猛火与雨盘的双重融合力量，生命值越低火属性威力越强，且在雨天会恢复HP。").
- The Pokedex description in Chinese must be extremely creative, descriptive, and explain how the traits of both parent Pokemon merged to adapt to its environment.`;

    const response = await generateContentWithRetry({
      model: 'gemini-3.5-flash',
      contents: `Fuse these two Pokemon:
Pokemon A: ${pokemonA.name} (${pokemonA.nameEn}), Types: ${pokemonA.types.join('/')}, Stats: ${JSON.stringify(pokemonA.stats)}, Ability: ${pokemonA.ability}
Pokemon B: ${pokemonB.name} (${pokemonB.nameEn}), Types: ${pokemonB.types.join('/')}, Stats: ${JSON.stringify(pokemonB.stats)}, Ability: ${pokemonB.ability}`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: 'Creative combined Chinese name of the fused Pokemon (e.g. 妙蛙皮卡丘)',
            },
            nameEn: {
              type: Type.STRING,
              description: 'Creative combined English name of the fused Pokemon (e.g. Pikabulb)',
            },
            types: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                'List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy, Dark',
            },
            stats: {
              type: Type.OBJECT,
              properties: {
                hp: { type: Type.INTEGER, description: 'Base HP (30-250)' },
                attack: { type: Type.INTEGER, description: 'Base Attack (30-200)' },
                defense: { type: Type.INTEGER, description: 'Base Defense (30-200)' },
                spAtk: { type: Type.INTEGER, description: 'Base Special Attack (30-200)' },
                spDef: { type: Type.INTEGER, description: 'Base Special Defense (30-200)' },
                speed: { type: Type.INTEGER, description: 'Base Speed (30-200)' },
              },
              required: ['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'],
            },
            height: { type: Type.NUMBER, description: 'Height in meters' },
            weight: { type: Type.NUMBER, description: 'Weight in kilograms' },
            ability: {
              type: Type.STRING,
              description: 'Name and description of its combined fusion ability in Chinese',
            },
            description: {
              type: Type.STRING,
              description:
                'An immersive Pokédex-style description explaining the fusion ecology in Chinese (at least 2-3 sentences).',
            },
          },
          required: ['name', 'nameEn', 'types', 'stats', 'height', 'weight', 'ability', 'description'],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Empty response from model');
    }

    res.json({
      ...generated(responseText),
      isFusion: true,
      fusionParents: {
        idA: pokemonA.id,
        nameA: pokemonA.name,
        isCustomA: pokemonA.isCustom === true,
        idB: pokemonB.id,
        nameB: pokemonB.name,
        isCustomB: pokemonB.isCustom === true,
      },
    });
  } catch {
    unavailable(res);
  }
});

// API Route - Pokemon AI Image Generator (Imagen 3 / Gemini 3.1 Flash Image fallback)
lab.post('/api/pokemon-generate-image', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: '尚未配置实验室的 Gemini 密钥。',
      });
    }

    const { pokemon } = req.body ?? {};
    if (!isProfile(pokemon) || !hasText(pokemon?.description)) {
      return res.status(400).json({ error: '请提供完整的宝可梦资料。' });
    }

    const { name, nameEn, types, description, ability } = pokemon;

    // Construct a highly detailed and stylized prompt
    let prompt = `A official high-quality full-body Pokémon illustration of "${name}" (${nameEn}), a custom ${types.join('/')}-type Pokémon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pokémon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;

    if (pokemon.isFusion && pokemon.fusionParents) {
      const parentAStr = pokemon.fusionParents.nameA ? `${pokemon.fusionParents.nameA}` : '';
      const parentBStr = pokemon.fusionParents.nameB ? ` and ${pokemon.fusionParents.nameB}` : '';
      if (parentAStr) {
        prompt = `A official high-quality full-body Pokémon illustration of "${name}" (${nameEn}), a creative fusion of ${parentAStr}${parentBStr}. It is a custom ${types.join('/')}-type Pokémon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pokémon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;
      }
    }

    let dataUrl: string | null = null;
    let lastErrorMsg = '';

    // Try High-Quality Image Generation (gemini-3.1-flash-image) first
    try {
      const response = await generateContentWithRetry({
        model: 'gemini-3.1-flash-image',
        contents: {
          parts: [
            {
              text: prompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: '1:1',
            imageSize: '1K',
          },
        },
      });

      if (response && response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType ?? 'image/png';
            if (!['image/png', 'image/webp', 'image/jpeg'].includes(mime)) continue;
            dataUrl = 'data:' + mime + ';base64,' + part.inlineData.data;
            break;
          }
        }
      }
    } catch (geminiError) {
      lastErrorMsg = errorText(geminiError);
    }

    // Fallback to gemini-3.1-flash-lite-image if high-quality failed or didn't return data
    if (!dataUrl) {
      try {
        console.log(`Trying fallback image generation with gemini-3.1-flash-lite-image...`);
        const response = await generateContentWithRetry({
          model: 'gemini-3.1-flash-lite-image',
          contents: {
            parts: [
              {
                text: prompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: '1:1',
            },
          },
        });

        if (response && response.candidates && response.candidates[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              const mime = part.inlineData.mimeType ?? 'image/png';
              if (!['image/png', 'image/webp', 'image/jpeg'].includes(mime)) continue;
              dataUrl = 'data:' + mime + ';base64,' + part.inlineData.data;
              break;
            }
          }
        }
      } catch (geminiError) {
        lastErrorMsg = errorText(geminiError);
      }
    }

    if (!dataUrl) {
      if (
        lastErrorMsg.includes('quota') ||
        lastErrorMsg.includes('RESOURCE_EXHAUSTED') ||
        lastErrorMsg.includes('limit') ||
        lastErrorMsg.includes('billing')
      ) {
        return res.status(429).json({ error: '暂时无法生成立绘，请稍后重试或检查服务端配额。' });
      }
      throw new Error(lastErrorMsg || 'Could not generate image from Gemini image models.');
    }

    res.json({ imageUrl: dataUrl });
  } catch {
    unavailable(res);
  }
});
