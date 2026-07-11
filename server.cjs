var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
var import_pokemon2 = __toESM(require("pokemon"), 1);

// src/data/pokemon.ts
var import_pokemon = __toESM(require("pokemon"), 1);

// src/data/pokemon_types.json
var pokemon_types_default = {
  "1": [
    "Grass",
    "Poison"
  ],
  "2": [
    "Grass",
    "Poison"
  ],
  "3": [
    "Grass",
    "Poison"
  ],
  "4": [
    "Fire"
  ],
  "5": [
    "Fire"
  ],
  "6": [
    "Fire",
    "Flying"
  ],
  "7": [
    "Water"
  ],
  "8": [
    "Water"
  ],
  "9": [
    "Water"
  ],
  "10": [
    "Bug"
  ],
  "11": [
    "Bug"
  ],
  "12": [
    "Bug",
    "Flying"
  ],
  "13": [
    "Bug",
    "Poison"
  ],
  "14": [
    "Bug",
    "Poison"
  ],
  "15": [
    "Bug",
    "Poison"
  ],
  "16": [
    "Normal",
    "Flying"
  ],
  "17": [
    "Normal",
    "Flying"
  ],
  "18": [
    "Normal",
    "Flying"
  ],
  "19": [
    "Normal"
  ],
  "20": [
    "Normal"
  ],
  "21": [
    "Normal",
    "Flying"
  ],
  "22": [
    "Normal",
    "Flying"
  ],
  "23": [
    "Poison"
  ],
  "24": [
    "Poison"
  ],
  "25": [
    "Electric"
  ],
  "26": [
    "Electric"
  ],
  "27": [
    "Ground"
  ],
  "28": [
    "Ground"
  ],
  "29": [
    "Poison"
  ],
  "30": [
    "Poison"
  ],
  "31": [
    "Poison",
    "Ground"
  ],
  "32": [
    "Poison"
  ],
  "33": [
    "Poison"
  ],
  "34": [
    "Poison",
    "Ground"
  ],
  "35": [
    "Fairy"
  ],
  "36": [
    "Fairy"
  ],
  "37": [
    "Fire"
  ],
  "38": [
    "Fire"
  ],
  "39": [
    "Normal",
    "Fairy"
  ],
  "40": [
    "Normal",
    "Fairy"
  ],
  "41": [
    "Poison",
    "Flying"
  ],
  "42": [
    "Poison",
    "Flying"
  ],
  "43": [
    "Grass",
    "Poison"
  ],
  "44": [
    "Grass",
    "Poison"
  ],
  "45": [
    "Grass",
    "Poison"
  ],
  "46": [
    "Bug",
    "Grass"
  ],
  "47": [
    "Bug",
    "Grass"
  ],
  "48": [
    "Bug",
    "Poison"
  ],
  "49": [
    "Bug",
    "Poison"
  ],
  "50": [
    "Ground"
  ],
  "51": [
    "Ground"
  ],
  "52": [
    "Normal"
  ],
  "53": [
    "Normal"
  ],
  "54": [
    "Water"
  ],
  "55": [
    "Water"
  ],
  "56": [
    "Fighting"
  ],
  "57": [
    "Fighting"
  ],
  "58": [
    "Fire"
  ],
  "59": [
    "Fire"
  ],
  "60": [
    "Water"
  ],
  "61": [
    "Water"
  ],
  "62": [
    "Water",
    "Fighting"
  ],
  "63": [
    "Psychic"
  ],
  "64": [
    "Psychic"
  ],
  "65": [
    "Psychic"
  ],
  "66": [
    "Fighting"
  ],
  "67": [
    "Fighting"
  ],
  "68": [
    "Fighting"
  ],
  "69": [
    "Grass",
    "Poison"
  ],
  "70": [
    "Grass",
    "Poison"
  ],
  "71": [
    "Grass",
    "Poison"
  ],
  "72": [
    "Water",
    "Poison"
  ],
  "73": [
    "Water",
    "Poison"
  ],
  "74": [
    "Rock",
    "Ground"
  ],
  "75": [
    "Rock",
    "Ground"
  ],
  "76": [
    "Rock",
    "Ground"
  ],
  "77": [
    "Fire"
  ],
  "78": [
    "Fire"
  ],
  "79": [
    "Water",
    "Psychic"
  ],
  "80": [
    "Water",
    "Psychic"
  ],
  "81": [
    "Electric",
    "Steel"
  ],
  "82": [
    "Electric",
    "Steel"
  ],
  "83": [
    "Normal",
    "Flying"
  ],
  "84": [
    "Normal",
    "Flying"
  ],
  "85": [
    "Normal",
    "Flying"
  ],
  "86": [
    "Water"
  ],
  "87": [
    "Water",
    "Ice"
  ],
  "88": [
    "Poison"
  ],
  "89": [
    "Poison"
  ],
  "90": [
    "Water"
  ],
  "91": [
    "Water",
    "Ice"
  ],
  "92": [
    "Ghost",
    "Poison"
  ],
  "93": [
    "Ghost",
    "Poison"
  ],
  "94": [
    "Ghost",
    "Poison"
  ],
  "95": [
    "Rock",
    "Ground"
  ],
  "96": [
    "Psychic"
  ],
  "97": [
    "Psychic"
  ],
  "98": [
    "Water"
  ],
  "99": [
    "Water"
  ],
  "100": [
    "Electric"
  ],
  "101": [
    "Electric"
  ],
  "102": [
    "Grass",
    "Psychic"
  ],
  "103": [
    "Grass",
    "Psychic"
  ],
  "104": [
    "Ground"
  ],
  "105": [
    "Ground"
  ],
  "106": [
    "Fighting"
  ],
  "107": [
    "Fighting"
  ],
  "108": [
    "Normal"
  ],
  "109": [
    "Poison"
  ],
  "110": [
    "Poison"
  ],
  "111": [
    "Ground",
    "Rock"
  ],
  "112": [
    "Ground",
    "Rock"
  ],
  "113": [
    "Normal"
  ],
  "114": [
    "Grass"
  ],
  "115": [
    "Normal"
  ],
  "116": [
    "Water"
  ],
  "117": [
    "Water"
  ],
  "118": [
    "Water"
  ],
  "119": [
    "Water"
  ],
  "120": [
    "Water"
  ],
  "121": [
    "Water",
    "Psychic"
  ],
  "122": [
    "Psychic",
    "Fairy"
  ],
  "123": [
    "Bug",
    "Flying"
  ],
  "124": [
    "Ice",
    "Psychic"
  ],
  "125": [
    "Electric"
  ],
  "126": [
    "Fire"
  ],
  "127": [
    "Bug"
  ],
  "128": [
    "Normal"
  ],
  "129": [
    "Water"
  ],
  "130": [
    "Water",
    "Flying"
  ],
  "131": [
    "Water",
    "Ice"
  ],
  "132": [
    "Normal"
  ],
  "133": [
    "Normal"
  ],
  "134": [
    "Water"
  ],
  "135": [
    "Electric"
  ],
  "136": [
    "Fire"
  ],
  "137": [
    "Normal"
  ],
  "138": [
    "Rock",
    "Water"
  ],
  "139": [
    "Rock",
    "Water"
  ],
  "140": [
    "Rock",
    "Water"
  ],
  "141": [
    "Rock",
    "Water"
  ],
  "142": [
    "Rock",
    "Flying"
  ],
  "143": [
    "Normal"
  ],
  "144": [
    "Ice",
    "Flying"
  ],
  "145": [
    "Electric",
    "Flying"
  ],
  "146": [
    "Fire",
    "Flying"
  ],
  "147": [
    "Dragon"
  ],
  "148": [
    "Dragon"
  ],
  "149": [
    "Dragon",
    "Flying"
  ],
  "150": [
    "Psychic"
  ],
  "151": [
    "Psychic"
  ],
  "152": [
    "Grass"
  ],
  "153": [
    "Grass"
  ],
  "154": [
    "Grass"
  ],
  "155": [
    "Fire"
  ],
  "156": [
    "Fire"
  ],
  "157": [
    "Fire"
  ],
  "158": [
    "Water"
  ],
  "159": [
    "Water"
  ],
  "160": [
    "Water"
  ],
  "161": [
    "Normal"
  ],
  "162": [
    "Normal"
  ],
  "163": [
    "Normal",
    "Flying"
  ],
  "164": [
    "Normal",
    "Flying"
  ],
  "165": [
    "Bug",
    "Flying"
  ],
  "166": [
    "Bug",
    "Flying"
  ],
  "167": [
    "Bug",
    "Poison"
  ],
  "168": [
    "Bug",
    "Poison"
  ],
  "169": [
    "Poison",
    "Flying"
  ],
  "170": [
    "Water",
    "Electric"
  ],
  "171": [
    "Water",
    "Electric"
  ],
  "172": [
    "Electric"
  ],
  "173": [
    "Fairy"
  ],
  "174": [
    "Normal",
    "Fairy"
  ],
  "175": [
    "Fairy"
  ],
  "176": [
    "Fairy",
    "Flying"
  ],
  "177": [
    "Psychic",
    "Flying"
  ],
  "178": [
    "Psychic",
    "Flying"
  ],
  "179": [
    "Electric"
  ],
  "180": [
    "Electric"
  ],
  "181": [
    "Electric"
  ],
  "182": [
    "Grass"
  ],
  "183": [
    "Water",
    "Fairy"
  ],
  "184": [
    "Water",
    "Fairy"
  ],
  "185": [
    "Rock"
  ],
  "186": [
    "Water"
  ],
  "187": [
    "Grass",
    "Flying"
  ],
  "188": [
    "Grass",
    "Flying"
  ],
  "189": [
    "Grass",
    "Flying"
  ],
  "190": [
    "Normal"
  ],
  "191": [
    "Grass"
  ],
  "192": [
    "Grass"
  ],
  "193": [
    "Bug",
    "Flying"
  ],
  "194": [
    "Water",
    "Ground"
  ],
  "195": [
    "Water",
    "Ground"
  ],
  "196": [
    "Psychic"
  ],
  "197": [
    "Dark"
  ],
  "198": [
    "Dark",
    "Flying"
  ],
  "199": [
    "Water",
    "Psychic"
  ],
  "200": [
    "Ghost"
  ],
  "201": [
    "Psychic"
  ],
  "202": [
    "Psychic"
  ],
  "203": [
    "Normal",
    "Psychic"
  ],
  "204": [
    "Bug"
  ],
  "205": [
    "Bug",
    "Steel"
  ],
  "206": [
    "Normal"
  ],
  "207": [
    "Ground",
    "Flying"
  ],
  "208": [
    "Steel",
    "Ground"
  ],
  "209": [
    "Fairy"
  ],
  "210": [
    "Fairy"
  ],
  "211": [
    "Water",
    "Poison"
  ],
  "212": [
    "Bug",
    "Steel"
  ],
  "213": [
    "Bug",
    "Rock"
  ],
  "214": [
    "Bug",
    "Fighting"
  ],
  "215": [
    "Dark",
    "Ice"
  ],
  "216": [
    "Normal"
  ],
  "217": [
    "Normal"
  ],
  "218": [
    "Fire"
  ],
  "219": [
    "Fire",
    "Rock"
  ],
  "220": [
    "Ice",
    "Ground"
  ],
  "221": [
    "Ice",
    "Ground"
  ],
  "222": [
    "Water",
    "Rock"
  ],
  "223": [
    "Water"
  ],
  "224": [
    "Water"
  ],
  "225": [
    "Ice",
    "Flying"
  ],
  "226": [
    "Water",
    "Flying"
  ],
  "227": [
    "Steel",
    "Flying"
  ],
  "228": [
    "Dark",
    "Fire"
  ],
  "229": [
    "Dark",
    "Fire"
  ],
  "230": [
    "Water",
    "Dragon"
  ],
  "231": [
    "Ground"
  ],
  "232": [
    "Ground"
  ],
  "233": [
    "Normal"
  ],
  "234": [
    "Normal"
  ],
  "235": [
    "Normal"
  ],
  "236": [
    "Fighting"
  ],
  "237": [
    "Fighting"
  ],
  "238": [
    "Ice",
    "Psychic"
  ],
  "239": [
    "Electric"
  ],
  "240": [
    "Fire"
  ],
  "241": [
    "Normal"
  ],
  "242": [
    "Normal"
  ],
  "243": [
    "Electric"
  ],
  "244": [
    "Fire"
  ],
  "245": [
    "Water"
  ],
  "246": [
    "Rock",
    "Ground"
  ],
  "247": [
    "Rock",
    "Ground"
  ],
  "248": [
    "Rock",
    "Dark"
  ],
  "249": [
    "Psychic",
    "Flying"
  ],
  "250": [
    "Fire",
    "Flying"
  ],
  "251": [
    "Psychic",
    "Grass"
  ],
  "252": [
    "Grass"
  ],
  "253": [
    "Grass"
  ],
  "254": [
    "Grass"
  ],
  "255": [
    "Fire"
  ],
  "256": [
    "Fire",
    "Fighting"
  ],
  "257": [
    "Fire",
    "Fighting"
  ],
  "258": [
    "Water"
  ],
  "259": [
    "Water",
    "Ground"
  ],
  "260": [
    "Water",
    "Ground"
  ],
  "261": [
    "Dark"
  ],
  "262": [
    "Dark"
  ],
  "263": [
    "Normal"
  ],
  "264": [
    "Normal"
  ],
  "265": [
    "Bug"
  ],
  "266": [
    "Bug"
  ],
  "267": [
    "Bug",
    "Flying"
  ],
  "268": [
    "Bug"
  ],
  "269": [
    "Bug",
    "Poison"
  ],
  "270": [
    "Water",
    "Grass"
  ],
  "271": [
    "Water",
    "Grass"
  ],
  "272": [
    "Water",
    "Grass"
  ],
  "273": [
    "Grass"
  ],
  "274": [
    "Grass",
    "Dark"
  ],
  "275": [
    "Grass",
    "Dark"
  ],
  "276": [
    "Normal",
    "Flying"
  ],
  "277": [
    "Normal",
    "Flying"
  ],
  "278": [
    "Water",
    "Flying"
  ],
  "279": [
    "Water",
    "Flying"
  ],
  "280": [
    "Psychic",
    "Fairy"
  ],
  "281": [
    "Psychic",
    "Fairy"
  ],
  "282": [
    "Psychic",
    "Fairy"
  ],
  "283": [
    "Bug",
    "Water"
  ],
  "284": [
    "Bug",
    "Flying"
  ],
  "285": [
    "Grass"
  ],
  "286": [
    "Grass",
    "Fighting"
  ],
  "287": [
    "Normal"
  ],
  "288": [
    "Normal"
  ],
  "289": [
    "Normal"
  ],
  "290": [
    "Bug",
    "Ground"
  ],
  "291": [
    "Bug",
    "Flying"
  ],
  "292": [
    "Bug",
    "Ghost"
  ],
  "293": [
    "Normal"
  ],
  "294": [
    "Normal"
  ],
  "295": [
    "Normal"
  ],
  "296": [
    "Fighting"
  ],
  "297": [
    "Fighting"
  ],
  "298": [
    "Normal",
    "Fairy"
  ],
  "299": [
    "Rock"
  ],
  "300": [
    "Normal"
  ],
  "301": [
    "Normal"
  ],
  "302": [
    "Dark",
    "Ghost"
  ],
  "303": [
    "Steel",
    "Fairy"
  ],
  "304": [
    "Steel",
    "Rock"
  ],
  "305": [
    "Steel",
    "Rock"
  ],
  "306": [
    "Steel",
    "Rock"
  ],
  "307": [
    "Fighting",
    "Psychic"
  ],
  "308": [
    "Fighting",
    "Psychic"
  ],
  "309": [
    "Electric"
  ],
  "310": [
    "Electric"
  ],
  "311": [
    "Electric"
  ],
  "312": [
    "Electric"
  ],
  "313": [
    "Bug"
  ],
  "314": [
    "Bug"
  ],
  "315": [
    "Grass",
    "Poison"
  ],
  "316": [
    "Poison"
  ],
  "317": [
    "Poison"
  ],
  "318": [
    "Water",
    "Dark"
  ],
  "319": [
    "Water",
    "Dark"
  ],
  "320": [
    "Water"
  ],
  "321": [
    "Water"
  ],
  "322": [
    "Fire",
    "Ground"
  ],
  "323": [
    "Fire",
    "Ground"
  ],
  "324": [
    "Fire"
  ],
  "325": [
    "Psychic"
  ],
  "326": [
    "Psychic"
  ],
  "327": [
    "Normal"
  ],
  "328": [
    "Ground"
  ],
  "329": [
    "Ground",
    "Dragon"
  ],
  "330": [
    "Ground",
    "Dragon"
  ],
  "331": [
    "Grass"
  ],
  "332": [
    "Grass",
    "Dark"
  ],
  "333": [
    "Normal",
    "Flying"
  ],
  "334": [
    "Dragon",
    "Flying"
  ],
  "335": [
    "Normal"
  ],
  "336": [
    "Poison"
  ],
  "337": [
    "Rock",
    "Psychic"
  ],
  "338": [
    "Rock",
    "Psychic"
  ],
  "339": [
    "Water",
    "Ground"
  ],
  "340": [
    "Water",
    "Ground"
  ],
  "341": [
    "Water"
  ],
  "342": [
    "Water",
    "Dark"
  ],
  "343": [
    "Ground",
    "Psychic"
  ],
  "344": [
    "Ground",
    "Psychic"
  ],
  "345": [
    "Rock",
    "Grass"
  ],
  "346": [
    "Rock",
    "Grass"
  ],
  "347": [
    "Rock",
    "Bug"
  ],
  "348": [
    "Rock",
    "Bug"
  ],
  "349": [
    "Water"
  ],
  "350": [
    "Water"
  ],
  "351": [
    "Normal"
  ],
  "352": [
    "Normal"
  ],
  "353": [
    "Ghost"
  ],
  "354": [
    "Ghost"
  ],
  "355": [
    "Ghost"
  ],
  "356": [
    "Ghost"
  ],
  "357": [
    "Grass",
    "Flying"
  ],
  "358": [
    "Psychic"
  ],
  "359": [
    "Dark"
  ],
  "360": [
    "Psychic"
  ],
  "361": [
    "Ice"
  ],
  "362": [
    "Ice"
  ],
  "363": [
    "Ice",
    "Water"
  ],
  "364": [
    "Ice",
    "Water"
  ],
  "365": [
    "Ice",
    "Water"
  ],
  "366": [
    "Water"
  ],
  "367": [
    "Water"
  ],
  "368": [
    "Water"
  ],
  "369": [
    "Water",
    "Rock"
  ],
  "370": [
    "Water"
  ],
  "371": [
    "Dragon"
  ],
  "372": [
    "Dragon"
  ],
  "373": [
    "Dragon",
    "Flying"
  ],
  "374": [
    "Steel",
    "Psychic"
  ],
  "375": [
    "Steel",
    "Psychic"
  ],
  "376": [
    "Steel",
    "Psychic"
  ],
  "377": [
    "Rock"
  ],
  "378": [
    "Ice"
  ],
  "379": [
    "Steel"
  ],
  "380": [
    "Dragon",
    "Psychic"
  ],
  "381": [
    "Dragon",
    "Psychic"
  ],
  "382": [
    "Water"
  ],
  "383": [
    "Ground"
  ],
  "384": [
    "Dragon",
    "Flying"
  ],
  "385": [
    "Steel",
    "Psychic"
  ],
  "386": [
    "Psychic"
  ],
  "387": [
    "Grass"
  ],
  "388": [
    "Grass"
  ],
  "389": [
    "Grass",
    "Ground"
  ],
  "390": [
    "Fire"
  ],
  "391": [
    "Fire",
    "Fighting"
  ],
  "392": [
    "Fire",
    "Fighting"
  ],
  "393": [
    "Water"
  ],
  "394": [
    "Water"
  ],
  "395": [
    "Water",
    "Steel"
  ],
  "396": [
    "Normal",
    "Flying"
  ],
  "397": [
    "Normal",
    "Flying"
  ],
  "398": [
    "Normal",
    "Flying"
  ],
  "399": [
    "Normal"
  ],
  "400": [
    "Normal",
    "Water"
  ],
  "401": [
    "Bug"
  ],
  "402": [
    "Bug"
  ],
  "403": [
    "Electric"
  ],
  "404": [
    "Electric"
  ],
  "405": [
    "Electric"
  ],
  "406": [
    "Grass",
    "Poison"
  ],
  "407": [
    "Grass",
    "Poison"
  ],
  "408": [
    "Rock"
  ],
  "409": [
    "Rock"
  ],
  "410": [
    "Rock",
    "Steel"
  ],
  "411": [
    "Rock",
    "Steel"
  ],
  "412": [
    "Bug"
  ],
  "413": [
    "Bug",
    "Grass"
  ],
  "414": [
    "Bug",
    "Flying"
  ],
  "415": [
    "Bug",
    "Flying"
  ],
  "416": [
    "Bug",
    "Flying"
  ],
  "417": [
    "Electric"
  ],
  "418": [
    "Water"
  ],
  "419": [
    "Water"
  ],
  "420": [
    "Grass"
  ],
  "421": [
    "Grass"
  ],
  "422": [
    "Water"
  ],
  "423": [
    "Water",
    "Ground"
  ],
  "424": [
    "Normal"
  ],
  "425": [
    "Ghost",
    "Flying"
  ],
  "426": [
    "Ghost",
    "Flying"
  ],
  "427": [
    "Normal"
  ],
  "428": [
    "Normal"
  ],
  "429": [
    "Ghost"
  ],
  "430": [
    "Dark",
    "Flying"
  ],
  "431": [
    "Normal"
  ],
  "432": [
    "Normal"
  ],
  "433": [
    "Psychic"
  ],
  "434": [
    "Poison",
    "Dark"
  ],
  "435": [
    "Poison",
    "Dark"
  ],
  "436": [
    "Steel",
    "Psychic"
  ],
  "437": [
    "Steel",
    "Psychic"
  ],
  "438": [
    "Rock"
  ],
  "439": [
    "Psychic",
    "Fairy"
  ],
  "440": [
    "Normal"
  ],
  "441": [
    "Normal",
    "Flying"
  ],
  "442": [
    "Ghost",
    "Dark"
  ],
  "443": [
    "Dragon",
    "Ground"
  ],
  "444": [
    "Dragon",
    "Ground"
  ],
  "445": [
    "Dragon",
    "Ground"
  ],
  "446": [
    "Normal"
  ],
  "447": [
    "Fighting"
  ],
  "448": [
    "Fighting",
    "Steel"
  ],
  "449": [
    "Ground"
  ],
  "450": [
    "Ground"
  ],
  "451": [
    "Poison",
    "Bug"
  ],
  "452": [
    "Poison",
    "Dark"
  ],
  "453": [
    "Poison",
    "Fighting"
  ],
  "454": [
    "Poison",
    "Fighting"
  ],
  "455": [
    "Grass"
  ],
  "456": [
    "Water"
  ],
  "457": [
    "Water"
  ],
  "458": [
    "Water",
    "Flying"
  ],
  "459": [
    "Grass",
    "Ice"
  ],
  "460": [
    "Grass",
    "Ice"
  ],
  "461": [
    "Dark",
    "Ice"
  ],
  "462": [
    "Electric",
    "Steel"
  ],
  "463": [
    "Normal"
  ],
  "464": [
    "Ground",
    "Rock"
  ],
  "465": [
    "Grass"
  ],
  "466": [
    "Electric"
  ],
  "467": [
    "Fire"
  ],
  "468": [
    "Fairy",
    "Flying"
  ],
  "469": [
    "Bug",
    "Flying"
  ],
  "470": [
    "Grass"
  ],
  "471": [
    "Ice"
  ],
  "472": [
    "Ground",
    "Flying"
  ],
  "473": [
    "Ice",
    "Ground"
  ],
  "474": [
    "Normal"
  ],
  "475": [
    "Psychic",
    "Fighting"
  ],
  "476": [
    "Rock",
    "Steel"
  ],
  "477": [
    "Ghost"
  ],
  "478": [
    "Ice",
    "Ghost"
  ],
  "479": [
    "Electric",
    "Ghost"
  ],
  "480": [
    "Psychic"
  ],
  "481": [
    "Psychic"
  ],
  "482": [
    "Psychic"
  ],
  "483": [
    "Steel",
    "Dragon"
  ],
  "484": [
    "Water",
    "Dragon"
  ],
  "485": [
    "Fire",
    "Steel"
  ],
  "486": [
    "Normal"
  ],
  "487": [
    "Ghost",
    "Dragon"
  ],
  "488": [
    "Psychic"
  ],
  "489": [
    "Water"
  ],
  "490": [
    "Water"
  ],
  "491": [
    "Dark"
  ],
  "492": [
    "Grass"
  ],
  "493": [
    "Normal"
  ],
  "494": [
    "Psychic",
    "Fire"
  ],
  "495": [
    "Grass"
  ],
  "496": [
    "Grass"
  ],
  "497": [
    "Grass"
  ],
  "498": [
    "Fire"
  ],
  "499": [
    "Fire",
    "Fighting"
  ],
  "500": [
    "Fire",
    "Fighting"
  ],
  "501": [
    "Water"
  ],
  "502": [
    "Water"
  ],
  "503": [
    "Water"
  ],
  "504": [
    "Normal"
  ],
  "505": [
    "Normal"
  ],
  "506": [
    "Normal"
  ],
  "507": [
    "Normal"
  ],
  "508": [
    "Normal"
  ],
  "509": [
    "Dark"
  ],
  "510": [
    "Dark"
  ],
  "511": [
    "Grass"
  ],
  "512": [
    "Grass"
  ],
  "513": [
    "Fire"
  ],
  "514": [
    "Fire"
  ],
  "515": [
    "Water"
  ],
  "516": [
    "Water"
  ],
  "517": [
    "Psychic"
  ],
  "518": [
    "Psychic"
  ],
  "519": [
    "Normal",
    "Flying"
  ],
  "520": [
    "Normal",
    "Flying"
  ],
  "521": [
    "Normal",
    "Flying"
  ],
  "522": [
    "Electric"
  ],
  "523": [
    "Electric"
  ],
  "524": [
    "Rock"
  ],
  "525": [
    "Rock"
  ],
  "526": [
    "Rock"
  ],
  "527": [
    "Psychic",
    "Flying"
  ],
  "528": [
    "Psychic",
    "Flying"
  ],
  "529": [
    "Ground"
  ],
  "530": [
    "Ground",
    "Steel"
  ],
  "531": [
    "Normal"
  ],
  "532": [
    "Fighting"
  ],
  "533": [
    "Fighting"
  ],
  "534": [
    "Fighting"
  ],
  "535": [
    "Water"
  ],
  "536": [
    "Water",
    "Ground"
  ],
  "537": [
    "Water",
    "Ground"
  ],
  "538": [
    "Fighting"
  ],
  "539": [
    "Fighting"
  ],
  "540": [
    "Bug",
    "Grass"
  ],
  "541": [
    "Bug",
    "Grass"
  ],
  "542": [
    "Bug",
    "Grass"
  ],
  "543": [
    "Bug",
    "Poison"
  ],
  "544": [
    "Bug",
    "Poison"
  ],
  "545": [
    "Bug",
    "Poison"
  ],
  "546": [
    "Grass",
    "Fairy"
  ],
  "547": [
    "Grass",
    "Fairy"
  ],
  "548": [
    "Grass"
  ],
  "549": [
    "Grass"
  ],
  "550": [
    "Water"
  ],
  "551": [
    "Ground",
    "Dark"
  ],
  "552": [
    "Ground",
    "Dark"
  ],
  "553": [
    "Ground",
    "Dark"
  ],
  "554": [
    "Fire"
  ],
  "555": [
    "Fire"
  ],
  "556": [
    "Grass"
  ],
  "557": [
    "Bug",
    "Rock"
  ],
  "558": [
    "Bug",
    "Rock"
  ],
  "559": [
    "Dark",
    "Fighting"
  ],
  "560": [
    "Dark",
    "Fighting"
  ],
  "561": [
    "Psychic",
    "Flying"
  ],
  "562": [
    "Ghost"
  ],
  "563": [
    "Ghost"
  ],
  "564": [
    "Water",
    "Rock"
  ],
  "565": [
    "Water",
    "Rock"
  ],
  "566": [
    "Rock",
    "Flying"
  ],
  "567": [
    "Rock",
    "Flying"
  ],
  "568": [
    "Poison"
  ],
  "569": [
    "Poison"
  ],
  "570": [
    "Dark"
  ],
  "571": [
    "Dark"
  ],
  "572": [
    "Normal"
  ],
  "573": [
    "Normal"
  ],
  "574": [
    "Psychic"
  ],
  "575": [
    "Psychic"
  ],
  "576": [
    "Psychic"
  ],
  "577": [
    "Psychic"
  ],
  "578": [
    "Psychic"
  ],
  "579": [
    "Psychic"
  ],
  "580": [
    "Water",
    "Flying"
  ],
  "581": [
    "Water",
    "Flying"
  ],
  "582": [
    "Ice"
  ],
  "583": [
    "Ice"
  ],
  "584": [
    "Ice"
  ],
  "585": [
    "Normal",
    "Grass"
  ],
  "586": [
    "Normal",
    "Grass"
  ],
  "587": [
    "Electric",
    "Flying"
  ],
  "588": [
    "Bug"
  ],
  "589": [
    "Bug",
    "Steel"
  ],
  "590": [
    "Grass",
    "Poison"
  ],
  "591": [
    "Grass",
    "Poison"
  ],
  "592": [
    "Water",
    "Ghost"
  ],
  "593": [
    "Water",
    "Ghost"
  ],
  "594": [
    "Water"
  ],
  "595": [
    "Bug",
    "Electric"
  ],
  "596": [
    "Bug",
    "Electric"
  ],
  "597": [
    "Grass",
    "Steel"
  ],
  "598": [
    "Grass",
    "Steel"
  ],
  "599": [
    "Steel"
  ],
  "600": [
    "Steel"
  ],
  "601": [
    "Steel"
  ],
  "602": [
    "Electric"
  ],
  "603": [
    "Electric"
  ],
  "604": [
    "Electric"
  ],
  "605": [
    "Psychic"
  ],
  "606": [
    "Psychic"
  ],
  "607": [
    "Ghost",
    "Fire"
  ],
  "608": [
    "Ghost",
    "Fire"
  ],
  "609": [
    "Ghost",
    "Fire"
  ],
  "610": [
    "Dragon"
  ],
  "611": [
    "Dragon"
  ],
  "612": [
    "Dragon"
  ],
  "613": [
    "Ice"
  ],
  "614": [
    "Ice"
  ],
  "615": [
    "Ice"
  ],
  "616": [
    "Bug"
  ],
  "617": [
    "Bug"
  ],
  "618": [
    "Ground",
    "Electric"
  ],
  "619": [
    "Fighting"
  ],
  "620": [
    "Fighting"
  ],
  "621": [
    "Dragon"
  ],
  "622": [
    "Ground",
    "Ghost"
  ],
  "623": [
    "Ground",
    "Ghost"
  ],
  "624": [
    "Dark",
    "Steel"
  ],
  "625": [
    "Dark",
    "Steel"
  ],
  "626": [
    "Normal"
  ],
  "627": [
    "Normal",
    "Flying"
  ],
  "628": [
    "Normal",
    "Flying"
  ],
  "629": [
    "Dark",
    "Flying"
  ],
  "630": [
    "Dark",
    "Flying"
  ],
  "631": [
    "Fire"
  ],
  "632": [
    "Bug",
    "Steel"
  ],
  "633": [
    "Dark",
    "Dragon"
  ],
  "634": [
    "Dark",
    "Dragon"
  ],
  "635": [
    "Dark",
    "Dragon"
  ],
  "636": [
    "Bug",
    "Fire"
  ],
  "637": [
    "Bug",
    "Fire"
  ],
  "638": [
    "Steel",
    "Fighting"
  ],
  "639": [
    "Rock",
    "Fighting"
  ],
  "640": [
    "Grass",
    "Fighting"
  ],
  "641": [
    "Flying"
  ],
  "642": [
    "Electric",
    "Flying"
  ],
  "643": [
    "Dragon",
    "Fire"
  ],
  "644": [
    "Dragon",
    "Electric"
  ],
  "645": [
    "Ground",
    "Flying"
  ],
  "646": [
    "Dragon",
    "Ice"
  ],
  "647": [
    "Water",
    "Fighting"
  ],
  "648": [
    "Normal",
    "Psychic"
  ],
  "649": [
    "Bug",
    "Steel"
  ],
  "650": [
    "Grass"
  ],
  "651": [
    "Grass"
  ],
  "652": [
    "Grass",
    "Fighting"
  ],
  "653": [
    "Fire"
  ],
  "654": [
    "Fire"
  ],
  "655": [
    "Fire",
    "Psychic"
  ],
  "656": [
    "Water"
  ],
  "657": [
    "Water"
  ],
  "658": [
    "Water",
    "Dark"
  ],
  "659": [
    "Normal"
  ],
  "660": [
    "Normal",
    "Ground"
  ],
  "661": [
    "Normal",
    "Flying"
  ],
  "662": [
    "Fire",
    "Flying"
  ],
  "663": [
    "Fire",
    "Flying"
  ],
  "664": [
    "Bug"
  ],
  "665": [
    "Bug"
  ],
  "666": [
    "Bug",
    "Flying"
  ],
  "667": [
    "Fire",
    "Normal"
  ],
  "668": [
    "Fire",
    "Normal"
  ],
  "669": [
    "Fairy"
  ],
  "670": [
    "Fairy"
  ],
  "671": [
    "Fairy"
  ],
  "672": [
    "Grass"
  ],
  "673": [
    "Grass"
  ],
  "674": [
    "Fighting"
  ],
  "675": [
    "Fighting",
    "Dark"
  ],
  "676": [
    "Normal"
  ],
  "677": [
    "Psychic"
  ],
  "678": [
    "Psychic"
  ],
  "679": [
    "Steel",
    "Ghost"
  ],
  "680": [
    "Steel",
    "Ghost"
  ],
  "681": [
    "Steel",
    "Ghost"
  ],
  "682": [
    "Fairy"
  ],
  "683": [
    "Fairy"
  ],
  "684": [
    "Fairy"
  ],
  "685": [
    "Fairy"
  ],
  "686": [
    "Dark",
    "Psychic"
  ],
  "687": [
    "Dark",
    "Psychic"
  ],
  "688": [
    "Rock",
    "Water"
  ],
  "689": [
    "Rock",
    "Water"
  ],
  "690": [
    "Poison",
    "Water"
  ],
  "691": [
    "Poison",
    "Dragon"
  ],
  "692": [
    "Water"
  ],
  "693": [
    "Water"
  ],
  "694": [
    "Electric",
    "Normal"
  ],
  "695": [
    "Electric",
    "Normal"
  ],
  "696": [
    "Rock",
    "Dragon"
  ],
  "697": [
    "Rock",
    "Dragon"
  ],
  "698": [
    "Rock",
    "Ice"
  ],
  "699": [
    "Rock",
    "Ice"
  ],
  "700": [
    "Fairy"
  ],
  "701": [
    "Fighting",
    "Flying"
  ],
  "702": [
    "Electric",
    "Fairy"
  ],
  "703": [
    "Rock",
    "Fairy"
  ],
  "704": [
    "Dragon"
  ],
  "705": [
    "Dragon"
  ],
  "706": [
    "Dragon"
  ],
  "707": [
    "Steel",
    "Fairy"
  ],
  "708": [
    "Ghost",
    "Grass"
  ],
  "709": [
    "Ghost",
    "Grass"
  ],
  "710": [
    "Ghost",
    "Grass"
  ],
  "711": [
    "Ghost",
    "Grass"
  ],
  "712": [
    "Ice"
  ],
  "713": [
    "Ice"
  ],
  "714": [
    "Flying",
    "Dragon"
  ],
  "715": [
    "Flying",
    "Dragon"
  ],
  "716": [
    "Fairy"
  ],
  "717": [
    "Dark",
    "Flying"
  ],
  "718": [
    "Dragon",
    "Ground"
  ],
  "719": [
    "Rock",
    "Fairy"
  ],
  "720": [
    "Psychic",
    "Ghost"
  ],
  "721": [
    "Fire",
    "Water"
  ],
  "722": [
    "Grass",
    "Flying"
  ],
  "723": [
    "Grass",
    "Flying"
  ],
  "724": [
    "Grass",
    "Ghost"
  ],
  "725": [
    "Fire"
  ],
  "726": [
    "Fire"
  ],
  "727": [
    "Fire",
    "Dark"
  ],
  "728": [
    "Water"
  ],
  "729": [
    "Water"
  ],
  "730": [
    "Water",
    "Fairy"
  ],
  "731": [
    "Normal",
    "Flying"
  ],
  "732": [
    "Normal",
    "Flying"
  ],
  "733": [
    "Normal",
    "Flying"
  ],
  "734": [
    "Normal"
  ],
  "735": [
    "Normal"
  ],
  "736": [
    "Bug"
  ],
  "737": [
    "Bug",
    "Electric"
  ],
  "738": [
    "Bug",
    "Electric"
  ],
  "739": [
    "Fighting"
  ],
  "740": [
    "Fighting",
    "Ice"
  ],
  "741": [
    "Fire",
    "Flying"
  ],
  "742": [
    "Bug",
    "Fairy"
  ],
  "743": [
    "Bug",
    "Fairy"
  ],
  "744": [
    "Rock"
  ],
  "745": [
    "Rock"
  ],
  "746": [
    "Water"
  ],
  "747": [
    "Poison",
    "Water"
  ],
  "748": [
    "Poison",
    "Water"
  ],
  "749": [
    "Ground"
  ],
  "750": [
    "Ground"
  ],
  "751": [
    "Water",
    "Bug"
  ],
  "752": [
    "Water",
    "Bug"
  ],
  "753": [
    "Grass"
  ],
  "754": [
    "Grass"
  ],
  "755": [
    "Grass",
    "Fairy"
  ],
  "756": [
    "Grass",
    "Fairy"
  ],
  "757": [
    "Poison",
    "Fire"
  ],
  "758": [
    "Poison",
    "Fire"
  ],
  "759": [
    "Normal",
    "Fighting"
  ],
  "760": [
    "Normal",
    "Fighting"
  ],
  "761": [
    "Grass"
  ],
  "762": [
    "Grass"
  ],
  "763": [
    "Grass"
  ],
  "764": [
    "Fairy"
  ],
  "765": [
    "Normal",
    "Psychic"
  ],
  "766": [
    "Fighting"
  ],
  "767": [
    "Bug",
    "Water"
  ],
  "768": [
    "Bug",
    "Water"
  ],
  "769": [
    "Ghost",
    "Ground"
  ],
  "770": [
    "Ghost",
    "Ground"
  ],
  "771": [
    "Water"
  ],
  "772": [
    "Normal"
  ],
  "773": [
    "Normal"
  ],
  "774": [
    "Rock",
    "Flying"
  ],
  "775": [
    "Normal"
  ],
  "776": [
    "Fire",
    "Dragon"
  ],
  "777": [
    "Electric",
    "Steel"
  ],
  "778": [
    "Ghost",
    "Fairy"
  ],
  "779": [
    "Water",
    "Psychic"
  ],
  "780": [
    "Normal",
    "Dragon"
  ],
  "781": [
    "Ghost",
    "Grass"
  ],
  "782": [
    "Dragon"
  ],
  "783": [
    "Dragon",
    "Fighting"
  ],
  "784": [
    "Dragon",
    "Fighting"
  ],
  "785": [
    "Electric",
    "Fairy"
  ],
  "786": [
    "Psychic",
    "Fairy"
  ],
  "787": [
    "Grass",
    "Fairy"
  ],
  "788": [
    "Water",
    "Fairy"
  ],
  "789": [
    "Psychic"
  ],
  "790": [
    "Psychic"
  ],
  "791": [
    "Psychic",
    "Steel"
  ],
  "792": [
    "Psychic",
    "Ghost"
  ],
  "793": [
    "Rock",
    "Poison"
  ],
  "794": [
    "Bug",
    "Fighting"
  ],
  "795": [
    "Bug",
    "Fighting"
  ],
  "796": [
    "Electric"
  ],
  "797": [
    "Steel",
    "Flying"
  ],
  "798": [
    "Grass",
    "Steel"
  ],
  "799": [
    "Dark",
    "Dragon"
  ],
  "800": [
    "Psychic"
  ],
  "801": [
    "Steel",
    "Fairy"
  ],
  "802": [
    "Fighting",
    "Ghost"
  ],
  "803": [
    "Poison"
  ],
  "804": [
    "Poison",
    "Dragon"
  ],
  "805": [
    "Rock",
    "Steel"
  ],
  "806": [
    "Fire",
    "Ghost"
  ],
  "807": [
    "Electric"
  ],
  "808": [
    "Steel"
  ],
  "809": [
    "Steel"
  ],
  "810": [
    "Grass"
  ],
  "811": [
    "Grass"
  ],
  "812": [
    "Grass"
  ],
  "813": [
    "Fire"
  ],
  "814": [
    "Fire"
  ],
  "815": [
    "Fire"
  ],
  "816": [
    "Water"
  ],
  "817": [
    "Water"
  ],
  "818": [
    "Water"
  ],
  "819": [
    "Normal"
  ],
  "820": [
    "Normal"
  ],
  "821": [
    "Flying"
  ],
  "822": [
    "Flying"
  ],
  "823": [
    "Flying",
    "Steel"
  ],
  "824": [
    "Bug"
  ],
  "825": [
    "Bug",
    "Psychic"
  ],
  "826": [
    "Bug",
    "Psychic"
  ],
  "827": [
    "Dark"
  ],
  "828": [
    "Dark"
  ],
  "829": [
    "Grass"
  ],
  "830": [
    "Grass"
  ],
  "831": [
    "Normal"
  ],
  "832": [
    "Normal"
  ],
  "833": [
    "Water"
  ],
  "834": [
    "Water",
    "Rock"
  ],
  "835": [
    "Electric"
  ],
  "836": [
    "Electric"
  ],
  "837": [
    "Rock"
  ],
  "838": [
    "Rock",
    "Fire"
  ],
  "839": [
    "Rock",
    "Fire"
  ],
  "840": [
    "Grass",
    "Dragon"
  ],
  "841": [
    "Grass",
    "Dragon"
  ],
  "842": [
    "Grass",
    "Dragon"
  ],
  "843": [
    "Ground"
  ],
  "844": [
    "Ground"
  ],
  "845": [
    "Flying",
    "Water"
  ],
  "846": [
    "Water"
  ],
  "847": [
    "Water"
  ],
  "848": [
    "Electric",
    "Poison"
  ],
  "849": [
    "Electric",
    "Poison"
  ],
  "850": [
    "Fire",
    "Bug"
  ],
  "851": [
    "Fire",
    "Bug"
  ],
  "852": [
    "Fighting"
  ],
  "853": [
    "Fighting"
  ],
  "854": [
    "Ghost"
  ],
  "855": [
    "Ghost"
  ],
  "856": [
    "Psychic"
  ],
  "857": [
    "Psychic"
  ],
  "858": [
    "Psychic",
    "Fairy"
  ],
  "859": [
    "Dark",
    "Fairy"
  ],
  "860": [
    "Dark",
    "Fairy"
  ],
  "861": [
    "Dark",
    "Fairy"
  ],
  "862": [
    "Dark",
    "Normal"
  ],
  "863": [
    "Steel"
  ],
  "864": [
    "Ghost"
  ],
  "865": [
    "Fighting"
  ],
  "866": [
    "Ice",
    "Psychic"
  ],
  "867": [
    "Ground",
    "Ghost"
  ],
  "868": [
    "Fairy"
  ],
  "869": [
    "Fairy"
  ],
  "870": [
    "Fighting"
  ],
  "871": [
    "Electric"
  ],
  "872": [
    "Ice",
    "Bug"
  ],
  "873": [
    "Ice",
    "Bug"
  ],
  "874": [
    "Rock"
  ],
  "875": [
    "Ice"
  ],
  "876": [
    "Psychic",
    "Normal"
  ],
  "877": [
    "Electric",
    "Dark"
  ],
  "878": [
    "Steel"
  ],
  "879": [
    "Steel"
  ],
  "880": [
    "Electric",
    "Dragon"
  ],
  "881": [
    "Electric",
    "Ice"
  ],
  "882": [
    "Water",
    "Dragon"
  ],
  "883": [
    "Water",
    "Ice"
  ],
  "884": [
    "Steel",
    "Dragon"
  ],
  "885": [
    "Dragon",
    "Ghost"
  ],
  "886": [
    "Dragon",
    "Ghost"
  ],
  "887": [
    "Dragon",
    "Ghost"
  ],
  "888": [
    "Fairy"
  ],
  "889": [
    "Fighting"
  ],
  "890": [
    "Poison",
    "Dragon"
  ],
  "891": [
    "Fighting"
  ],
  "892": [
    "Fighting",
    "Dark"
  ],
  "893": [
    "Dark",
    "Grass"
  ],
  "894": [
    "Electric"
  ],
  "895": [
    "Dragon"
  ],
  "896": [
    "Ice"
  ],
  "897": [
    "Ghost"
  ],
  "898": [
    "Psychic",
    "Grass"
  ],
  "899": [
    "Normal",
    "Psychic"
  ],
  "900": [
    "Bug",
    "Rock"
  ],
  "901": [
    "Ground",
    "Normal"
  ],
  "902": [
    "Water",
    "Ghost"
  ],
  "903": [
    "Fighting",
    "Poison"
  ],
  "904": [
    "Dark",
    "Poison"
  ],
  "905": [
    "Fairy",
    "Flying"
  ],
  "906": [
    "Grass"
  ],
  "907": [
    "Grass"
  ],
  "908": [
    "Grass",
    "Dark"
  ],
  "909": [
    "Fire"
  ],
  "910": [
    "Fire"
  ],
  "911": [
    "Fire",
    "Ghost"
  ],
  "912": [
    "Water"
  ],
  "913": [
    "Water"
  ],
  "914": [
    "Water",
    "Fighting"
  ],
  "915": [
    "Normal"
  ],
  "916": [
    "Normal"
  ],
  "917": [
    "Bug"
  ],
  "918": [
    "Bug"
  ],
  "919": [
    "Bug"
  ],
  "920": [
    "Bug",
    "Dark"
  ],
  "921": [
    "Electric"
  ],
  "922": [
    "Electric",
    "Fighting"
  ],
  "923": [
    "Electric",
    "Fighting"
  ],
  "924": [
    "Normal"
  ],
  "925": [
    "Normal"
  ],
  "926": [
    "Fairy"
  ],
  "927": [
    "Fairy"
  ],
  "928": [
    "Grass",
    "Normal"
  ],
  "929": [
    "Grass",
    "Normal"
  ],
  "930": [
    "Grass",
    "Normal"
  ],
  "931": [
    "Normal",
    "Flying"
  ],
  "932": [
    "Rock"
  ],
  "933": [
    "Rock"
  ],
  "934": [
    "Rock"
  ],
  "935": [
    "Fire"
  ],
  "936": [
    "Fire",
    "Psychic"
  ],
  "937": [
    "Fire",
    "Ghost"
  ],
  "938": [
    "Electric"
  ],
  "939": [
    "Electric"
  ],
  "940": [
    "Electric",
    "Flying"
  ],
  "941": [
    "Electric",
    "Flying"
  ],
  "942": [
    "Dark"
  ],
  "943": [
    "Dark"
  ],
  "944": [
    "Poison",
    "Normal"
  ],
  "945": [
    "Poison",
    "Normal"
  ],
  "946": [
    "Grass",
    "Ghost"
  ],
  "947": [
    "Grass",
    "Ghost"
  ],
  "948": [
    "Ground",
    "Grass"
  ],
  "949": [
    "Ground",
    "Grass"
  ],
  "950": [
    "Rock"
  ],
  "951": [
    "Grass"
  ],
  "952": [
    "Grass",
    "Fire"
  ],
  "953": [
    "Bug"
  ],
  "954": [
    "Bug",
    "Psychic"
  ],
  "955": [
    "Psychic"
  ],
  "956": [
    "Psychic"
  ],
  "957": [
    "Fairy",
    "Steel"
  ],
  "958": [
    "Fairy",
    "Steel"
  ],
  "959": [
    "Fairy",
    "Steel"
  ],
  "960": [
    "Water"
  ],
  "961": [
    "Water"
  ],
  "962": [
    "Flying",
    "Dark"
  ],
  "963": [
    "Water"
  ],
  "964": [
    "Water"
  ],
  "965": [
    "Steel",
    "Poison"
  ],
  "966": [
    "Steel",
    "Poison"
  ],
  "967": [
    "Dragon",
    "Normal"
  ],
  "968": [
    "Steel"
  ],
  "969": [
    "Rock",
    "Poison"
  ],
  "970": [
    "Rock",
    "Poison"
  ],
  "971": [
    "Ghost"
  ],
  "972": [
    "Ghost"
  ],
  "973": [
    "Flying",
    "Fighting"
  ],
  "974": [
    "Ice"
  ],
  "975": [
    "Ice"
  ],
  "976": [
    "Water",
    "Psychic"
  ],
  "977": [
    "Water"
  ],
  "978": [
    "Dragon",
    "Water"
  ],
  "979": [
    "Fighting",
    "Ghost"
  ],
  "980": [
    "Poison",
    "Ground"
  ],
  "981": [
    "Normal",
    "Psychic"
  ],
  "982": [
    "Normal"
  ],
  "983": [
    "Dark",
    "Steel"
  ],
  "984": [
    "Ground",
    "Fighting"
  ],
  "985": [
    "Fairy",
    "Psychic"
  ],
  "986": [
    "Grass",
    "Dark"
  ],
  "987": [
    "Ghost",
    "Fairy"
  ],
  "988": [
    "Bug",
    "Fighting"
  ],
  "989": [
    "Electric",
    "Ground"
  ],
  "990": [
    "Ground",
    "Steel"
  ],
  "991": [
    "Ice",
    "Water"
  ],
  "992": [
    "Fighting",
    "Electric"
  ],
  "993": [
    "Dark",
    "Flying"
  ],
  "994": [
    "Fire",
    "Poison"
  ],
  "995": [
    "Rock",
    "Electric"
  ],
  "996": [
    "Dragon",
    "Ice"
  ],
  "997": [
    "Dragon",
    "Ice"
  ],
  "998": [
    "Dragon",
    "Ice"
  ],
  "999": [
    "Ghost"
  ],
  "1000": [
    "Steel",
    "Ghost"
  ],
  "1001": [
    "Dark",
    "Grass"
  ],
  "1002": [
    "Dark",
    "Ice"
  ],
  "1003": [
    "Dark",
    "Ground"
  ],
  "1004": [
    "Dark",
    "Fire"
  ],
  "1005": [
    "Dragon",
    "Dark"
  ],
  "1006": [
    "Fairy",
    "Fighting"
  ],
  "1007": [
    "Fighting",
    "Dragon"
  ],
  "1008": [
    "Electric",
    "Dragon"
  ],
  "1009": [
    "Water",
    "Dragon"
  ],
  "1010": [
    "Grass",
    "Psychic"
  ],
  "1011": [
    "Grass",
    "Dragon"
  ],
  "1012": [
    "Grass",
    "Ghost"
  ],
  "1013": [
    "Grass",
    "Ghost"
  ],
  "1014": [
    "Poison",
    "Fighting"
  ],
  "1015": [
    "Poison",
    "Psychic"
  ],
  "1016": [
    "Poison",
    "Fairy"
  ],
  "1017": [
    "Grass"
  ],
  "1018": [
    "Steel",
    "Dragon"
  ],
  "1019": [
    "Grass",
    "Dragon"
  ],
  "1020": [
    "Fire",
    "Dragon"
  ],
  "1021": [
    "Electric",
    "Dragon"
  ],
  "1022": [
    "Rock",
    "Psychic"
  ],
  "1023": [
    "Steel",
    "Psychic"
  ],
  "1024": [
    "Normal"
  ],
  "1025": [
    "Poison",
    "Ghost"
  ]
};

// src/data/mega_data.ts
var MEGA_DATA_MAP = {
  3: [
    {
      id: 10033,
      name: "\u8D85\u7EA7\u5999\u86D9\u82B1",
      nameEn: "Mega Venusaur",
      types: ["Grass", "Poison"],
      stats: { hp: 80, attack: 100, defense: 123, spAtk: 122, spDef: 120, speed: 80 },
      height: 2.4,
      weight: 155.5,
      ability: "\u539A\u8102\u80AA (Thick Fat)",
      description: "\u6CE8\u5165\u4E86\u8D85\u7EA7\u8FDB\u5316\u7684\u80FD\u91CF\uFF0C\u80CC\u4E0A\u7684\u82B1\u6735\u751F\u957F\u5F97\u66F4\u52A0\u5DE8\u5927\u3002\u7531\u4E8E\u817F\u90E8\u53D8\u5F97\u66F4\u52A0\u5F3A\u58EE\uFF0C\u53EF\u4EE5\u652F\u6491\u6C89\u91CD\u7684\u8EAF\u4F53\uFF0C\u80FD\u8010\u53D7\u6781\u9AD8\u7684\u6E29\u5EA6\u4E0E\u5BD2\u51B7\u3002"
    }
  ],
  6: [
    {
      id: 10034,
      name: "\u8D85\u7EA7\u55B7\u706B\u9F99X",
      nameEn: "Mega Charizard X",
      types: ["Fire", "Dragon"],
      stats: { hp: 78, attack: 130, defense: 111, spAtk: 130, spDef: 85, speed: 100 },
      height: 1.7,
      weight: 110.5,
      ability: "\u786C\u722A (Tough Claws)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u540E\u901A\u4F53\u53D8\u4E3A\u9ED1\u8272\uFF0C\u53E3\u4E2D\u5410\u51FA\u51B0\u51B7\u8000\u773C\u7684\u84DD\u8272\u706B\u7130\u3002\u5C5E\u6027\u4ECE\u706B/\u98DE\u884C\u53D8\u4E3A\u4E86\u706B/\u9F99\uFF0C\u5176\u7269\u7406\u653B\u51FB\u529B\u5F97\u5230\u4E86\u6BC1\u706D\u6027\u7684\u63D0\u5347\u3002"
    },
    {
      id: 10035,
      name: "\u8D85\u7EA7\u55B7\u706B\u9F99Y",
      nameEn: "Mega Charizard Y",
      types: ["Fire", "Flying"],
      stats: { hp: 78, attack: 104, defense: 78, spAtk: 159, spDef: 115, speed: 100 },
      height: 1.7,
      weight: 100.5,
      ability: "\u65E5\u7167 (Drought)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u540E\u7684\u5F62\u6001\u3002\u5176\u5C16\u9510\u7684\u89D2\u4E0E\u4F38\u957F\u7684\u5C3E\u5DF4\u90FD\u6D41\u9732\u51FA\u654F\u6377\u7684\u7279\u5F81\uFF0C\u98DE\u7FD4\u80FD\u529B\u4E5F\u5927\u5927\u8D85\u8D8A\u4E86\u55B7\u706B\u9F99\uFF0C\u80FD\u77AC\u95F4\u5347\u8D77\u8000\u773C\u7684\u70C8\u65E5\u3002"
    }
  ],
  9: [
    {
      id: 10036,
      name: "\u8D85\u7EA7\u6C34\u7BAD\u9F9F",
      nameEn: "Mega Blastoise",
      types: ["Water"],
      stats: { hp: 79, attack: 103, defense: 120, spAtk: 135, spDef: 115, speed: 78 },
      height: 1.6,
      weight: 101.1,
      ability: "\u8D85\u7EA7\u53D1\u5C04\u5668 (Mega Launcher)",
      description: "\u80CC\u4E0A\u7684\u4E24\u95E8\u5927\u70AE\u878D\u5408\u6210\u4E86\u4E00\u95E8\u5DE8\u5927\u7684\u4E3B\u70AE\uFF0C\u53CC\u81C2\u4E5F\u5404\u589E\u52A0\u4E86\u4E00\u95E8\u5C0F\u70AE\u3002\u5C04\u7A0B\u6781\u8FDC\uFF0C\u5176\u55B7\u5C04\u51FA\u7684\u6C34\u6D41\u751A\u81F3\u80FD\u8D2F\u7A7F\u575A\u786C\u7684\u94A2\u677F\u3002"
    }
  ],
  26: [
    {
      id: 10304,
      name: "\u8D85\u7EA7\u96F7\u4E18X",
      nameEn: "Mega Raichu X",
      types: ["Electric"],
      stats: { hp: 60, attack: 135, defense: 95, spAtk: 90, spDef: 95, speed: 110 },
      height: 1.2,
      weight: 38,
      ability: "\u7535\u6C14\u5236\u9020\u8005 (Electric Surge)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u96F7\u4E18X\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10305,
      name: "\u8D85\u7EA7\u96F7\u4E18Y",
      nameEn: "Mega Raichu Y",
      types: ["Electric"],
      stats: { hp: 60, attack: 100, defense: 55, spAtk: 160, spDef: 80, speed: 130 },
      height: 1,
      weight: 26,
      ability: "\u65E0\u9632\u5B88 (No Guard)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u96F7\u4E18Y\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  36: [
    {
      id: 10278,
      name: "\u8D85\u7EA7\u76AE\u53EF\u897F",
      nameEn: "Mega Clefable",
      types: ["Fairy", "Flying"],
      stats: { hp: 95, attack: 80, defense: 93, spAtk: 135, spDef: 110, speed: 70 },
      height: 1.7,
      weight: 42.3,
      ability: "\u9B54\u6CD5\u955C (Magic Bounce)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u76AE\u53EF\u897F\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  65: [
    {
      id: 10037,
      name: "\u8D85\u7EA7\u80E1\u5730",
      nameEn: "Mega Alakazam",
      types: ["Psychic"],
      stats: { hp: 55, attack: 50, defense: 65, spAtk: 175, spDef: 105, speed: 150 },
      height: 1.2,
      weight: 48,
      ability: "\u590D\u5236 (Trace)",
      description: "\u6240\u6709\u7684\u529B\u91CF\u90FD\u8F6C\u5316\u4E3A\u8D85\u80FD\u529B\uFF0C\u624B\u4E2D\u7684\u52FA\u5B50\u589E\u52A0\u5230\u4E86\u4E94\u628A\u3002\u7EA2\u8272\u7684\u989D\u9AA8\u9690\u85CF\u7740\u65E0\u7A77\u7684\u8111\u529B\uFF0C\u53EF\u4EE5\u7528\u4E00\u77AC\u95F4\u7684\u95EA\u5FF5\u6D1E\u5BDF\u5BF9\u624B\u7684\u4E00\u5207\u6218\u672F\u3002"
    }
  ],
  71: [
    {
      id: 10279,
      name: "\u8D85\u7EA7\u5927\u98DF\u82B1",
      nameEn: "Mega Victreebel",
      types: ["Grass", "Poison"],
      stats: { hp: 80, attack: 125, defense: 85, spAtk: 135, spDef: 95, speed: 70 },
      height: 4.5,
      weight: 125.5,
      ability: "\u5185\u810F\u51FA\u51FB (Innards Out)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5927\u98DF\u82B1\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  94: [
    {
      id: 10038,
      name: "\u8D85\u7EA7\u803F\u9B3C",
      nameEn: "Mega Gengar",
      types: ["Ghost", "Poison"],
      stats: { hp: 60, attack: 65, defense: 80, spAtk: 170, spDef: 95, speed: 130 },
      height: 1.4,
      weight: 40.5,
      ability: "\u8E29\u5F71 (Shadow Tag)",
      description: "\u4E0B\u534A\u8EAB\u9690\u85CF\u5728\u5F02\u6B21\u5143\u4E2D\uFF0C\u989D\u5934\u4E0A\u51FA\u73B0\u4E86\u80FD\u591F\u770B\u7A7F\u4E00\u5207\u7684\u7B2C\u4E09\u53EA\u773C\u3002\u51E1\u662F\u548C\u5B83\u5BF9\u89C6\u7684\u5F71\u5B50\u90FD\u4F1A\u88AB\u7262\u7262\u9501\u6B7B\uFF0C\u6C38\u8FDC\u65E0\u6CD5\u4ECE\u5669\u68A6\u4E2D\u9003\u8131\u3002"
    }
  ],
  121: [
    {
      id: 10280,
      name: "\u8D85\u7EA7\u5B9D\u77F3\u6D77\u661F",
      nameEn: "Mega Starmie",
      types: ["Water", "Psychic"],
      stats: { hp: 60, attack: 100, defense: 105, spAtk: 130, spDef: 105, speed: 120 },
      height: 2.3,
      weight: 80,
      ability: "\u5927\u529B\u58EB (Huge Power)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5B9D\u77F3\u6D77\u661F\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  130: [
    {
      id: 10041,
      name: "\u8D85\u7EA7\u66B4\u9CA4\u9F99",
      nameEn: "Mega Gyarados",
      types: ["Water", "Dark"],
      stats: { hp: 95, attack: 155, defense: 109, spAtk: 70, spDef: 130, speed: 81 },
      height: 6.5,
      weight: 305,
      ability: "\u7834\u683C (Mold Breaker)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u8BA9\u5B83\u66B4\u8650\u7684\u672C\u80FD\u5B8C\u5168\u89C9\u9192\uFF0C\u5C5E\u6027\u53D8\u6210\u4E86\u6C34\u548C\u6076\u3002\u5176\u575A\u786C\u7684\u8EAB\u4F53\u80FD\u591F\u5288\u5F00\u72C2\u98CE\u66B4\u96E8\u548C\u6C79\u6D8C\u6D77\u6D6A\uFF0C\u751A\u81F3\u80FD\u5236\u9020\u5207\u65AD\u5927\u9646\u7684\u5DE8\u5927\u6F29\u6DA1\u3002"
    }
  ],
  142: [
    {
      id: 10042,
      name: "\u8D85\u7EA7\u5316\u77F3\u7FFC\u9F99",
      nameEn: "Mega Aerodactyl",
      types: ["Rock", "Flying"],
      stats: { hp: 80, attack: 135, defense: 85, spAtk: 70, spDef: 95, speed: 150 },
      height: 2.1,
      weight: 79,
      ability: "\u786C\u722A (Tough Claws)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u4F7F\u5176\u8EAB\u4F53\u7684\u4E00\u90E8\u5206\u77F3\u5316\uFF0C\u957F\u51FA\u4E86\u9ED1\u8272\u952F\u9F7F\u72B6\u7684\u5C16\u523A\u3002\u7531\u4E8E\u8D85\u8FDB\u5316\u80FD\u91CF\u7684\u523A\u6FC0\uFF0C\u5B83\u53D8\u5F97\u6BD4\u5E73\u65F6\u66F4\u52A0\u66B4\u8E81\uFF0C\u8FD9\u88AB\u8BA4\u4E3A\u662F\u5B83\u539F\u672C\u7684\u771F\u9762\u76EE\u3002"
    }
  ],
  149: [
    {
      id: 10281,
      name: "\u8D85\u7EA7\u5FEB\u9F99",
      nameEn: "Mega Dragonite",
      types: ["Dragon", "Flying"],
      stats: { hp: 91, attack: 124, defense: 115, spAtk: 145, spDef: 125, speed: 100 },
      height: 2.2,
      weight: 290,
      ability: "\u591A\u91CD\u9CDE\u7247 (Multiscale)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5FEB\u9F99\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  150: [
    {
      id: 10043,
      name: "\u8D85\u7EA7\u8D85\u68A6X",
      nameEn: "Mega Mewtwo X",
      types: ["Psychic", "Fighting"],
      stats: { hp: 106, attack: 190, defense: 100, spAtk: 154, spDef: 100, speed: 130 },
      height: 2.3,
      weight: 127,
      ability: "\u4E0D\u5C48\u4E4B\u5FC3 (Steadfast)",
      description: "\u8EAB\u4F53\u7531\u4E8E\u6781\u5EA6\u7684\u6124\u6012\u548C\u529B\u91CF\u81A8\u80C0\u800C\u53D8\u5F97\u808C\u8089\u53D1\u8FBE\uFF0C\u83B7\u5F97\u4E86\u5F3A\u5927\u7684\u7269\u7406\u653B\u51FB\u529B\u4E0E\u683C\u6597\u5C5E\u6027\u3002\u5176\u53CC\u817F\u4E00\u8E6C\u4FBF\u80FD\u8DE8\u8D8A\u5343\u5C71\u4E07\u6C34\u3002"
    },
    {
      id: 10044,
      name: "\u8D85\u7EA7\u8D85\u68A6Y",
      nameEn: "Mega Mewtwo Y",
      types: ["Psychic"],
      stats: { hp: 106, attack: 150, defense: 70, spAtk: 194, spDef: 120, speed: 140 },
      height: 1.5,
      weight: 33,
      ability: "\u4E0D\u7720 (Insomnia)",
      description: "\u8EAB\u4F53\u53D8\u5F97\u5A07\u5C0F\uFF0C\u4F46\u8111\u90E8\u548C\u795E\u7ECF\u6781\u5176\u53D1\u8FBE\u3002\u4E0D\u4EC5\u53EF\u4EE5\u7528\u610F\u5FF5\u6298\u53E0\u7A7A\u95F4\uFF0C\u4EC5\u51ED\u4E00\u95EA\u4E4B\u5FF5\u5C31\u80FD\u5728\u65E0\u5F62\u4E2D\u7C89\u788E\u5DE8\u5927\u7684\u5CA9\u77F3\u4E0E\u9AD8\u8038\u7684\u6469\u5929\u5927\u697C\u3002"
    }
  ],
  154: [
    {
      id: 10282,
      name: "\u8D85\u7EA7\u5927\u7AFA\u8475",
      nameEn: "Mega Meganium",
      types: ["Grass", "Fairy"],
      stats: { hp: 80, attack: 92, defense: 115, spAtk: 143, spDef: 115, speed: 80 },
      height: 2.4,
      weight: 201,
      ability: "\u70C8\u9633\u8000\u4E16 (Mega Sol)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5927\u7AFA\u8475\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  160: [
    {
      id: 10283,
      name: "\u8D85\u7EA7\u5927\u529B\u9CC4",
      nameEn: "Mega Feraligatr",
      types: ["Water", "Dragon"],
      stats: { hp: 85, attack: 160, defense: 125, spAtk: 89, spDef: 93, speed: 78 },
      height: 2.3,
      weight: 108.8,
      ability: "\u9F99\u5316 (Dragonize)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5927\u529B\u9CC4\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  181: [
    {
      id: 10045,
      name: "\u8D85\u7EA7\u7535\u9F99",
      nameEn: "Mega Ampharos",
      types: ["Electric", "Dragon"],
      stats: { hp: 90, attack: 95, defense: 105, spAtk: 165, spDef: 110, speed: 45 },
      height: 1.4,
      weight: 61.5,
      ability: "\u7834\u683C (Mold Breaker)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u8BA9\u5B83\u539F\u672C\u9000\u5316\u7684\u9F99\u65CF\u57FA\u56E0\u89C9\u9192\uFF0C\u957F\u51FA\u4E86\u7F8E\u4E3D\u800C\u6D53\u5BC6\u7684\u767D\u8272\u957F\u53D1\uFF0C\u6BDB\u53D1\u4E2D\u8574\u542B\u7740\u6781\u5176\u9AD8\u7EAF\u5EA6\u7684\u7535\u80FD\u3002"
    }
  ],
  212: [
    {
      id: 10046,
      name: "\u8D85\u7EA7\u5DE8\u94B3\u87B3\u8782",
      nameEn: "Mega Scizor",
      types: ["Bug", "Steel"],
      stats: { hp: 70, attack: 150, defense: 140, spAtk: 65, spDef: 100, speed: 75 },
      height: 2,
      weight: 125,
      ability: "\u6280\u672F\u9AD8\u624B (Technician)",
      description: "\u53CC\u87AF\u5DE8\u5927\u5316\u5E76\u5E26\u6709\u5C16\u523A\uFF0C\u94B3\u53E3\u751A\u81F3\u80FD\u5C06\u6700\u575A\u786C\u7684\u94BB\u77F3\u7532\u58F3\u6495\u6210\u7C89\u788E\u3002\u7531\u4E8E\u5916\u58F3\u8FC7\u70ED\uFF0C\u5B83\u9700\u8981\u4E0D\u65AD\u5730\u5F00\u5408\u94B3\u5B50\u6765\u6563\u70ED\u3002"
    }
  ],
  214: [
    {
      id: 10047,
      name: "\u8D85\u7EA7\u8D6B\u62C9\u514B\u7F57\u65AF",
      nameEn: "Mega Heracross",
      types: ["Bug", "Fighting"],
      stats: { hp: 80, attack: 185, defense: 115, spAtk: 40, spDef: 105, speed: 75 },
      height: 1.7,
      weight: 92.5,
      ability: "\u8FDE\u7EED\u653B\u51FB (Skill Link)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u4EE4\u5B83\u7684\u808C\u8089\u6781\u5176\u53D1\u8FBE\uFF0C\u80FD\u591F\u53D1\u6325\u51FA\u8DB3\u4EE5\u6380\u7FFB\u6469\u5929\u5927\u697C\u7684\u86EE\u529B\u3002\u867D\u7136\u901F\u5EA6\u6709\u6240\u964D\u4F4E\uFF0C\u4F46\u5176\u7206\u53D1\u529B\u51A0\u7EDD\u7FA4\u96C4\u3002"
    }
  ],
  227: [
    {
      id: 10284,
      name: "\u8D85\u7EA7\u76D4\u7532\u9E1F",
      nameEn: "Mega Skarmory",
      types: ["Steel", "Flying"],
      stats: { hp: 65, attack: 140, defense: 110, spAtk: 40, spDef: 100, speed: 110 },
      height: 1.7,
      weight: 40.4,
      ability: "\u575A\u6BC5 (Stalwart)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u76D4\u7532\u9E1F\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  248: [
    {
      id: 10049,
      name: "\u8D85\u7EA7\u73ED\u57FA\u62C9\u65AF",
      nameEn: "Mega Tyranitar",
      types: ["Rock", "Dark"],
      stats: { hp: 100, attack: 164, defense: 150, spAtk: 95, spDef: 120, speed: 71 },
      height: 2.5,
      weight: 255,
      ability: "\u626C\u6C99 (Sand Stream)",
      description: "\u6EE1\u6EA2\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\u5728\u5176\u80F8\u90E8\u548C\u80CC\u90E8\u88C2\u5F00\uFF0C\u9732\u51FA\u7329\u7EA2\u8272\u7684\u53D1\u5149\u6838\u5FC3\u3002\u5176\u653B\u51FB\u548C\u9632\u5FA1\u90FD\u8FBE\u5230\u4E86\u6781\u81F4\uFF0C\u4F1A\u65E0\u60C5\u5730\u7C89\u788E\u4E00\u5207\u6321\u8DEF\u7684\u5BF9\u624B\u3002"
    }
  ],
  254: [
    {
      id: 10065,
      name: "\u8D85\u7EA7\u8725\u8734\u738B",
      nameEn: "Mega Sceptile",
      types: ["Grass", "Dragon"],
      stats: { hp: 70, attack: 110, defense: 75, spAtk: 145, spDef: 85, speed: 145 },
      height: 1.9,
      weight: 55.2,
      ability: "\u907F\u96F7\u9488 (Lightning Rod)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u4EE4\u5B83\u957F\u51FA\u4E86\u5E26\u6709\u5C16\u523A\u7684\u5F3A\u97E7\u5DE8\u5C3E\uFF0C\u5C5E\u6027\u4E5F\u53D8\u6210\u4E86\u8349\u4E0E\u9F99\u3002\u5B83\u80FD\u591F\u5207\u65AD\u5C3E\u5DF4\u7684\u4E00\u90E8\u5206\uFF0C\u50CF\u5BFC\u5F39\u4E00\u6837\u5C06\u5176\u53D1\u5C04\u51FA\u53BB\u51FB\u4E2D\u76EE\u6807\u3002"
    }
  ],
  257: [
    {
      id: 10050,
      name: "\u8D85\u7EA7\u706B\u7130\u9E21",
      nameEn: "Mega Blaziken",
      types: ["Fire", "Fighting"],
      stats: { hp: 80, attack: 160, defense: 80, spAtk: 130, spDef: 80, speed: 100 },
      height: 1.9,
      weight: 52,
      ability: "\u52A0\u901F (Speed Boost)",
      description: "\u624B\u8155\u4E0A\u55B7\u5C04\u51FA\u7684\u706B\u7130\u53D8\u5F97\u66F4\u52A0\u70BD\u70ED\u3002\u968F\u7740\u6218\u6597\u65F6\u95F4\u8D8A\u62D6\u8D8A\u957F\uFF0C\u5B83\u7684\u901F\u5EA6\u548C\u7206\u53D1\u529B\u8FD8\u4F1A\u6C38\u65E0\u6B62\u5883\u5730\u7EE7\u7EED\u63D0\u5347\u3002"
    }
  ],
  260: [
    {
      id: 10064,
      name: "\u8D85\u7EA7\u5DE8\u6CBC\u602A",
      nameEn: "Mega Swampert",
      types: ["Water", "Ground"],
      stats: { hp: 100, attack: 150, defense: 110, spAtk: 85, spDef: 110, speed: 70 },
      height: 1.9,
      weight: 102,
      ability: "\u60A0\u6E38\u81EA\u5982 (Swift Swim)",
      description: "\u4E0A\u534A\u8EAB\u7684\u808C\u8089\u83B7\u5F97\u4E86\u6781\u5176\u60CA\u4EBA\u7684\u6210\u957F\u3002\u4E0D\u4EC5\u80FD\u5728\u6C34\u4E2D\u4EE5\u7EDD\u4F26\u7684\u901F\u5EA6\u7A7F\u68AD\uFF0C\u5728\u9646\u5730\u4E0A\u7684\u4E00\u51FB\u4E5F\u8DB3\u4EE5\u5C06\u4E00\u8258\u5DE8\u8F6E\u7838\u6210\u4E24\u534A\u3002"
    }
  ],
  282: [
    {
      id: 10051,
      name: "\u8D85\u7EA7\u6C99\u5948\u6735",
      nameEn: "Mega Gardevoir",
      types: ["Psychic", "Fairy"],
      stats: { hp: 68, attack: 85, defense: 65, spAtk: 165, spDef: 135, speed: 100 },
      height: 1.6,
      weight: 48.4,
      ability: "\u5996\u7CBE\u76AE\u80A4 (Pixilate)",
      description: "\u8EAB\u4E0A\u7EAF\u767D\u8272\u7684\u88D9\u6446\u7EFD\u653E\u5F00\u6765\uFF0C\u663E\u5F97\u6781\u5EA6\u795E\u5723\u9AD8\u96C5\u3002\u5B83\u80FD\u901A\u8FC7\u5168\u8EAB\u7684\u8D85\u80FD\u529B\u5BF9\u7A7A\u6C14\u8FDB\u884C\u6298\u53E0\uFF0C\u4ECE\u800C\u5236\u9020\u51FA\u541E\u566C\u5BF9\u624B\u7684\u8FF7\u4F60\u9ED1\u6D1E\u3002"
    }
  ],
  302: [
    {
      id: 10066,
      name: "\u8D85\u7EA7\u52FE\u9B42\u773C",
      nameEn: "Mega Sableye",
      types: ["Dark", "Ghost"],
      stats: { hp: 50, attack: 85, defense: 125, spAtk: 85, spDef: 115, speed: 20 },
      height: 0.5,
      weight: 161,
      ability: "\u9B54\u6CD5\u955C (Magic Bounce)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u540E\u7684\u52FE\u9B42\u773C\u3002\u4F53\u5185\u7684\u8D85\u7EA7\u80FD\u91CF\u5168\u90FD\u96C6\u4E2D\u5230\u4E86\u80F8\u53E3\u7684\u7EA2\u5B9D\u77F3\u4E0A\u3002\u90A3\u9897\u7EA2\u5B9D\u77F3\u81A8\u80C0\u5F00\u6765\u5265\u79BB\u4E86\u8EAB\u4F53\uFF0C\u53D8\u6210\u4E86\u4E00\u9762\u5DE8\u5927\u65E0\u6BD4\u3001\u80FD\u53CD\u5F39\u4E00\u5207\u5F02\u5E38\u62DB\u5F0F\u7684\u5B9D\u77F3\u76FE\u724C\u3002"
    }
  ],
  303: [
    {
      id: 10052,
      name: "\u8D85\u7EA7\u5927\u5634\u5A03",
      nameEn: "Mega Mawile",
      types: ["Steel", "Fairy"],
      stats: { hp: 50, attack: 105, defense: 125, spAtk: 55, spDef: 95, speed: 50 },
      height: 1,
      weight: 23.5,
      ability: "\u5927\u529B\u58EB (Huge Power)",
      description: "\u8111\u540E\u7684\u4E24\u5BF9\u94A2\u989A\u4F1A\u75AF\u72C2\u5730\u8815\u52A8\u3002\u8FD9\u5BF9\u5927\u989A\u62E5\u6709\u7740\u5927\u529B\u58EB\u4E00\u822C\u7684\u54AC\u5408\u529B\u91CF\uFF0C\u80FD\u5728\u4E00\u77AC\u95F4\u54AC\u788E\u6700\u575A\u56FA\u7684\u5408\u91D1\u88C5\u7532\u3002"
    }
  ],
  306: [
    {
      id: 10053,
      name: "\u8D85\u7EA7\u6CE2\u58EB\u53EF\u591A\u62C9",
      nameEn: "Mega Aggron",
      types: ["Steel"],
      stats: { hp: 70, attack: 140, defense: 230, spAtk: 60, spDef: 80, speed: 50 },
      height: 2.2,
      weight: 395,
      ability: "\u8FC7\u6EE4 (Filter)",
      description: "\u7531\u4E8E\u8D85\u7EA7\u8FDB\u5316\u7684\u5F3A\u70C8\u523A\u6FC0\uFF0C\u5B83\u820D\u5F03\u4E86\u539F\u672C\u7684\u5CA9\u77F3\u5C5E\u6027\uFF0C\u53D8\u4E3A\u4E86\u7EAF\u6B63\u7684\u94A2\u5C5E\u6027\u3002\u5176\u65E0\u61C8\u53EF\u51FB\u7684\u5916\u58F3\u80FD\u627F\u53D7\u4EFB\u4F55\u5F62\u5F0F\u7684\u8D85\u7EA7\u91CD\u51FB\u3002"
    }
  ],
  358: [
    {
      id: 10306,
      name: "\u8D85\u7EA7\u98CE\u94C3\u94C3",
      nameEn: "Mega Chimecho",
      types: ["Psychic", "Steel"],
      stats: { hp: 75, attack: 50, defense: 110, spAtk: 135, spDef: 120, speed: 65 },
      height: 1.2,
      weight: 8,
      ability: "\u6F02\u6D6E (Levitate)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u98CE\u94C3\u94C3\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  359: [
    {
      id: 10307,
      name: "\u8D85\u7EA7\u963F\u52C3\u68AD\u9C81Z",
      nameEn: "Mega Absol Z",
      types: ["Dark", "Ghost"],
      stats: { hp: 65, attack: 154, defense: 60, spAtk: 75, spDef: 60, speed: 151 },
      height: 1.2,
      weight: 49,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u963F\u52C3\u68AD\u9C81Z\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10057,
      name: "\u8D85\u7EA7\u963F\u52C3\u68AD\u9C81",
      nameEn: "Mega Absol",
      types: ["Dark"],
      stats: { hp: 65, attack: 150, defense: 60, spAtk: 115, spDef: 60, speed: 115 },
      height: 1.2,
      weight: 49,
      ability: "\u9B54\u6CD5\u955C (Magic Bounce)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u963F\u52C3\u68AD\u9C81\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  362: [
    {
      id: 10074,
      name: "\u8D85\u7EA7\u51B0\u9B3C\u62A4",
      nameEn: "Mega Glalie",
      types: ["Ice"],
      stats: { hp: 80, attack: 120, defense: 80, spAtk: 120, spDef: 80, speed: 100 },
      height: 2.1,
      weight: 350.2,
      ability: "\u51B0\u51BB\u76AE\u80A4 (Refrigerate)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u65F6\u7684\u5E9E\u5927\u80FD\u91CF\u4F7F\u5B83\u7684\u5634\u5DF4\u5F00\u88C2\uFF0C\u4E0B\u989A\u8131\u81FC\uFF0C\u56E0\u6B64\u65E0\u6CD5\u5408\u62E2\u5634\u5DF4\u3002\u5B83\u4F1A\u4ECE\u5F20\u5927\u7684\u53E3\u4E2D\u55B7\u51FA\u6781\u5EA6\u4E25\u5BD2\u7684\u66B4\u98CE\u96EA\uFF0C\u5C06\u654C\u4EBA\u77AC\u95F4\u51BB\u7ED3\u3002"
    }
  ],
  373: [
    {
      id: 10089,
      name: "\u8D85\u7EA7\u66B4\u98DE\u9F99",
      nameEn: "Mega Salamence",
      types: ["Dragon", "Flying"],
      stats: { hp: 95, attack: 145, defense: 130, spAtk: 120, spDef: 90, speed: 120 },
      height: 1.8,
      weight: 112.6,
      ability: "\u98DE\u884C\u76AE\u80A4 (Aerilate)",
      description: "\u53CC\u7FFC\u878D\u5408\u6210\u4E86\u4E00\u4E2A\u65B0\u6708\u578B\u7684\u5DE8\u5927\u7FC5\u8180\u3002\u5176\u6781\u5FEB\u7684\u98DE\u7FD4\u901F\u5EA6\u548C\u66B4\u70C8\u65E0\u6BD4\u7684\u6027\u683C\uFF0C\u8BA9\u5B83\u88AB\u79F0\u4E3A\u201C\u8840\u7EA2\u65B0\u6708\u201D\u3002"
    }
  ],
  376: [
    {
      id: 10076,
      name: "\u8D85\u7EA7\u5DE8\u91D1\u602A",
      nameEn: "Mega Metagross",
      types: ["Steel", "Psychic"],
      stats: { hp: 80, attack: 145, defense: 150, spAtk: 105, spDef: 110, speed: 110 },
      height: 2.5,
      weight: 942.9,
      ability: "\u786C\u722A (Tough Claws)",
      description: "\u56DB\u4E2A\u5927\u8111\u7531\u4E8E\u8D85\u8FDB\u5316\u80FD\u91CF\u800C\u878D\u5408\u4E3A\u4E00\u4E2A\u6781\u5EA6\u51B7\u9759\u7684\u8D85\u7EA7\u667A\u8111\uFF0C\u667A\u5546\u8D85\u8D8A\u4EBA\u7C7B\u3002\u5B83\u80FD\u5728\u4E00\u5FAE\u79D2\u5185\u8BA1\u7B97\u51FA\u65E0\u6570\u79CD\u5FC5\u80DC\u7684\u653B\u9632\u7B56\u7565\u3002"
    }
  ],
  380: [
    {
      id: 10062,
      name: "\u8D85\u7EA7\u62C9\u5E1D\u4E9A\u65AF",
      nameEn: "Mega Latias",
      types: ["Dragon", "Psychic"],
      stats: { hp: 80, attack: 100, defense: 120, spAtk: 140, spDef: 150, speed: 120 },
      height: 1.8,
      weight: 52,
      ability: "\u6F02\u6D6E (Levitate)",
      description: "\u8EAB\u4F53\u88AB\u8000\u773C\u7684\u7D2B\u8272\u6D41\u7EBF\u578B\u5916\u58F3\u5305\u88F9\uFF0C\u8D85\u7EA7\u8FDB\u5316\u540E\u5176\u611F\u5E94\u80FD\u529B\u4E0E\u6781\u901F\u98DE\u884C\u7684\u654F\u6377\u5EA6\u90FD\u6709\u4E86\u8D85\u8D8A\u7269\u7406\u5E38\u8BC6\u7684\u98DE\u8DC3\u3002"
    }
  ],
  381: [
    {
      id: 10063,
      name: "\u8D85\u7EA7\u62C9\u5E1D\u6B27\u65AF",
      nameEn: "Mega Latios",
      types: ["Dragon", "Psychic"],
      stats: { hp: 80, attack: 130, defense: 100, spAtk: 160, spDef: 120, speed: 120 },
      height: 2.3,
      weight: 70,
      ability: "\u6F02\u6D6E (Levitate)",
      description: "\u5176\u6D41\u7EBF\u578B\u55B7\u6C14\u673A\u822C\u7684\u8EAB\u4F53\u5F97\u5230\u4E86\u7EC8\u6781\u8FDB\u5316\u3002\u5B83\u80FD\u6BD4\u4EFB\u4F55\u8D85\u97F3\u901F\u6218\u673A\u8FD8\u8981\u66F4\u8FC5\u901F\u5730\u6495\u88C2\u957F\u7A7A\uFF0C\u5E76\u7528\u5FF5\u529B\u8BA9\u5927\u7247\u6D77\u6C34\u51BB\u7ED3\u3002"
    }
  ],
  384: [
    {
      id: 10079,
      name: "\u8D85\u7EA7\u70C8\u7A7A\u5750",
      nameEn: "Mega Rayquaza",
      types: ["Dragon", "Flying"],
      stats: { hp: 105, attack: 180, defense: 100, spAtk: 180, spDef: 100, speed: 115 },
      height: 10.8,
      weight: 392,
      ability: "\u5FB7\u5C14\u5854\u6C14\u6D41 (Delta Stream)",
      description: "\u4ECE\u81ED\u6C27\u5C42\u98DE\u4E34\u7684\u53E4\u8001\u795E\u660E\u3002\u8D85\u7EA7\u8FDB\u5316\u8BA9\u5B83\u6D51\u8EAB\u6563\u53D1\u7740\u91D1\u8272\u7684\u795E\u5723\u4E1D\u5E26\uFF0C\u80FD\u4EE5\u547C\u98CE\u5524\u96E8\u7684\u4F1F\u529B\u5E73\u606F\u76D6\u6B27\u5361\u548C\u56FA\u62C9\u591A\u7684\u65F7\u4E16\u51B3\u6218\u3002"
    }
  ],
  398: [
    {
      id: 10308,
      name: "\u8D85\u7EA7\u59C6\u514B\u9E70",
      nameEn: "Mega Staraptor",
      types: ["Fighting", "Flying"],
      stats: { hp: 85, attack: 140, defense: 100, spAtk: 60, spDef: 90, speed: 110 },
      height: 1.9,
      weight: 50,
      ability: "\u5531\u53CD\u8C03 (Contrary)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u59C6\u514B\u9E70\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  445: [
    {
      id: 10058,
      name: "\u8D85\u7EA7\u70C8\u54AC\u9646\u9CA8",
      nameEn: "Mega Garchomp",
      types: ["Dragon", "Ground"],
      stats: { hp: 108, attack: 170, defense: 115, spAtk: 120, spDef: 95, speed: 92 },
      height: 2.1,
      weight: 105,
      ability: "\u6C99\u4E4B\u529B (Sand Force)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u8FC7\u5269\u7684\u80FD\u91CF\u4EE4\u5176\u53CC\u81C2\u7684\u9570\u5200\u5B8C\u5168\u878D\u5316\u4E3A\u4E86\u53EF\u6015\u7684\u7EA2\u8272\u5DE8\u5203\u3002\u5B83\u7684\u6027\u683C\u6781\u5176\u55DC\u8840\u51F6\u72E0\uFF0C\u4F1A\u5728\u6F2B\u5929\u98CE\u6C99\u4E2D\u5C06\u5BF9\u624B\u6495\u6210\u788E\u7247\u3002"
    },
    {
      id: 10309,
      name: "\u8D85\u7EA7\u70C8\u54AC\u9646\u9CA8Z",
      nameEn: "Mega Garchomp Z",
      types: ["Dragon"],
      stats: { hp: 108, attack: 130, defense: 85, spAtk: 141, spDef: 85, speed: 151 },
      height: 1.9,
      weight: 99,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u70C8\u54AC\u9646\u9CA8Z\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  448: [
    {
      id: 10059,
      name: "\u8D85\u7EA7\u8DEF\u5361\u5229\u6B27",
      nameEn: "Mega Lucario",
      types: ["Fighting", "Steel"],
      stats: { hp: 70, attack: 145, defense: 88, spAtk: 140, spDef: 70, speed: 112 },
      height: 1.3,
      weight: 57.5,
      ability: "\u9002\u5E94\u529B (Adaptability)",
      description: "\u7531\u4E8E\u5168\u8EAB\u6D41\u6EA2\u7684\u6CE2\u5BFC\u80FD\u91CF\uFF0C\u5B83\u7684\u6BDB\u53D1\u548C\u56DB\u80A2\u90FD\u67D3\u4E0A\u4E86\u8363\u8000\u7684\u6218\u7EB9\u3002\u53EF\u4EE5\u7528\u5FC3\u773C\u611F\u77E5\u767E\u91CC\u4E4B\u5916\u7684\u751F\u7269\uFF0C\u6218\u610F\u72C2\u98D9\uFF0C\u6C38\u4E0D\u9000\u7F29\u3002"
    },
    {
      id: 10310,
      name: "\u8D85\u7EA7\u8DEF\u5361\u5229\u6B27Z",
      nameEn: "Mega Lucario Z",
      types: ["Fighting", "Steel"],
      stats: { hp: 70, attack: 100, defense: 70, spAtk: 164, spDef: 70, speed: 151 },
      height: 1.3,
      weight: 49.4,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8DEF\u5361\u5229\u6B27Z\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  478: [
    {
      id: 10285,
      name: "\u8D85\u7EA7\u96EA\u5996\u5973",
      nameEn: "Mega Froslass",
      types: ["Ice", "Ghost"],
      stats: { hp: 70, attack: 80, defense: 70, spAtk: 140, spDef: 100, speed: 120 },
      height: 2.6,
      weight: 29.6,
      ability: "\u964D\u96EA (Snow Warning)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u96EA\u5996\u5973\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  485: [
    {
      id: 10311,
      name: "\u8D85\u7EA7\u5E2D\u591A\u84DD\u6069",
      nameEn: "Mega Heatran",
      types: ["Fire", "Steel"],
      stats: { hp: 91, attack: 120, defense: 106, spAtk: 175, spDef: 141, speed: 67 },
      height: 2.8,
      weight: 570,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5E2D\u591A\u84DD\u6069\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  491: [
    {
      id: 10312,
      name: "\u8D85\u7EA7\u8FBE\u514B\u83B1\u4F0A",
      nameEn: "Mega Darkrai",
      types: ["Dark"],
      stats: { hp: 70, attack: 120, defense: 130, spAtk: 165, spDef: 130, speed: 85 },
      height: 3,
      weight: 240,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8FBE\u514B\u83B1\u4F0A\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  500: [
    {
      id: 10286,
      name: "\u8D85\u7EA7\u708E\u6B66\u738B",
      nameEn: "Mega Emboar",
      types: ["Fire", "Fighting"],
      stats: { hp: 110, attack: 148, defense: 75, spAtk: 110, spDef: 110, speed: 75 },
      height: 1.8,
      weight: 180.3,
      ability: "\u7834\u683C (Mold Breaker)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u708E\u6B66\u738B\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  530: [
    {
      id: 10287,
      name: "\u8D85\u7EA7\u9F99\u5934\u5730\u9F20",
      nameEn: "Mega Excadrill",
      types: ["Ground", "Steel"],
      stats: { hp: 110, attack: 165, defense: 100, spAtk: 65, spDef: 65, speed: 103 },
      height: 0.9,
      weight: 60,
      ability: "\u7A7F\u523A\u94BB (Piercing Drill)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u9F99\u5934\u5730\u9F20\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  545: [
    {
      id: 10288,
      name: "\u8D85\u7EA7\u8708\u86A3\u738B",
      nameEn: "Mega Scolipede",
      types: ["Bug", "Poison"],
      stats: { hp: 60, attack: 140, defense: 149, spAtk: 75, spDef: 99, speed: 62 },
      height: 3.2,
      weight: 230.5,
      ability: "\u786C\u58F3\u76D4\u7532 (Shell Armor)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8708\u86A3\u738B\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  560: [
    {
      id: 10289,
      name: "\u8D85\u7EA7\u5934\u5DFE\u6DF7\u6DF7",
      nameEn: "Mega Scrafty",
      types: ["Dark", "Fighting"],
      stats: { hp: 65, attack: 130, defense: 135, spAtk: 55, spDef: 135, speed: 68 },
      height: 1.1,
      weight: 31,
      ability: "\u5A01\u5413 (Intimidate)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5934\u5DFE\u6DF7\u6DF7\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  604: [
    {
      id: 10290,
      name: "\u8D85\u7EA7\u9EBB\u9EBB\u9CD7\u9C7C\u738B",
      nameEn: "Mega Eelektross",
      types: ["Electric"],
      stats: { hp: 85, attack: 145, defense: 80, spAtk: 135, spDef: 90, speed: 80 },
      height: 3,
      weight: 180,
      ability: "\u9EBB\u9EBB\u5347\u534E (Eelevate)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u9EBB\u9EBB\u9CD7\u9C7C\u738B\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  609: [
    {
      id: 10291,
      name: "\u8D85\u7EA7\u6C34\u6676\u706F\u706B\u7075",
      nameEn: "Mega Chandelure",
      types: ["Ghost", "Fire"],
      stats: { hp: 60, attack: 75, defense: 110, spAtk: 175, spDef: 110, speed: 90 },
      height: 2.5,
      weight: 69.6,
      ability: "\u7A7F\u900F (Infiltrator)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6C34\u6676\u706F\u706B\u7075\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  623: [
    {
      id: 10313,
      name: "\u8D85\u7EA7\u6CE5\u5076\u5DE8\u4EBA",
      nameEn: "Mega Golurk",
      types: ["Ground", "Ghost"],
      stats: { hp: 89, attack: 159, defense: 105, spAtk: 70, spDef: 105, speed: 55 },
      height: 4,
      weight: 330,
      ability: "\u65E0\u5F62\u62F3 (Unseen Fist)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6CE5\u5076\u5DE8\u4EBA\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  652: [
    {
      id: 10292,
      name: "\u8D85\u7EA7\u5E03\u91CC\u5361\u9686",
      nameEn: "Mega Chesnaught",
      types: ["Grass", "Fighting"],
      stats: { hp: 88, attack: 137, defense: 172, spAtk: 74, spDef: 115, speed: 44 },
      height: 1.6,
      weight: 90,
      ability: "\u9632\u5F39 (Bulletproof)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5E03\u91CC\u5361\u9686\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  655: [
    {
      id: 10293,
      name: "\u8D85\u7EA7\u5996\u706B\u7EA2\u72D0",
      nameEn: "Mega Delphox",
      types: ["Fire", "Psychic"],
      stats: { hp: 75, attack: 69, defense: 72, spAtk: 159, spDef: 125, speed: 134 },
      height: 1.5,
      weight: 39,
      ability: "\u6F02\u6D6E (Levitate)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5996\u706B\u7EA2\u72D0\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  658: [
    {
      id: 10294,
      name: "\u8D85\u7EA7\u7532\u8D3A\u5FCD\u86D9",
      nameEn: "Mega Greninja",
      types: ["Water", "Dark"],
      stats: { hp: 72, attack: 125, defense: 77, spAtk: 133, spDef: 81, speed: 142 },
      height: 1.5,
      weight: 40,
      ability: "\u53D8\u5E7B\u81EA\u5982 (Protean)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u7532\u8D3A\u5FCD\u86D9\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  668: [
    {
      id: 10295,
      name: "\u8D85\u7EA7\u706B\u708E\u72EE",
      nameEn: "Mega Pyroar",
      types: ["Fire", "Normal"],
      stats: { hp: 86, attack: 88, defense: 92, spAtk: 129, spDef: 86, speed: 126 },
      height: 1.5,
      weight: 93.3,
      ability: "\u706B\u708E\u9B03\u6BDB (Fire Mane)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u706B\u708E\u72EE\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  670: [
    {
      id: 10296,
      name: "\u8D85\u7EA7\u82B1\u53F6\u8482",
      nameEn: "Mega Floette",
      types: ["Fairy"],
      stats: { hp: 74, attack: 85, defense: 87, spAtk: 155, spDef: 148, speed: 102 },
      height: 0.2,
      weight: 100.8,
      ability: "\u5996\u7CBE\u6C14\u573A (Fairy Aura)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u82B1\u53F6\u8482\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  678: [
    {
      id: 10314,
      name: "\u8D85\u7EA7\u8D85\u80FD\u5999\u55B5(\u516C)",
      nameEn: "Mega Meowstic (Male)",
      types: ["Psychic"],
      stats: { hp: 74, attack: 48, defense: 76, spAtk: 143, spDef: 101, speed: 124 },
      height: 0.8,
      weight: 10.1,
      ability: "\u590D\u5236 (Trace)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8D85\u80FD\u5999\u55B5(\u516C)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10326,
      name: "\u8D85\u7EA7\u8D85\u80FD\u5999\u55B5(\u6BCD)",
      nameEn: "Mega Meowstic (Female)",
      types: ["Psychic"],
      stats: { hp: 74, attack: 48, defense: 76, spAtk: 143, spDef: 101, speed: 124 },
      height: 0.8,
      weight: 10.1,
      ability: "\u5531\u53CD\u8C03 (Contrary)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8D85\u80FD\u5999\u55B5(\u6BCD)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  687: [
    {
      id: 10297,
      name: "\u8D85\u7EA7\u4E4C\u8D3C\u738B",
      nameEn: "Mega Malamar",
      types: ["Dark", "Psychic"],
      stats: { hp: 86, attack: 102, defense: 88, spAtk: 98, spDef: 120, speed: 88 },
      height: 2.9,
      weight: 69.8,
      ability: "\u5531\u53CD\u8C03 (Contrary)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u4E4C\u8D3C\u738B\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  689: [
    {
      id: 10298,
      name: "\u8D85\u7EA7\u9F9F\u8DB3\u5DE8\u94E0",
      nameEn: "Mega Barbaracle",
      types: ["Rock", "Fighting"],
      stats: { hp: 72, attack: 140, defense: 130, spAtk: 64, spDef: 106, speed: 88 },
      height: 2.2,
      weight: 100,
      ability: "\u786C\u722A (Tough Claws)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u9F9F\u8DB3\u5DE8\u94E0\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  691: [
    {
      id: 10299,
      name: "\u8D85\u7EA7\u6BD2\u85FB\u9F99",
      nameEn: "Mega Dragalge",
      types: ["Poison", "Dragon"],
      stats: { hp: 65, attack: 85, defense: 105, spAtk: 132, spDef: 163, speed: 44 },
      height: 2.1,
      weight: 100.3,
      ability: "\u518D\u751F\u529B (Regenerator)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6BD2\u85FB\u9F99\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  701: [
    {
      id: 10300,
      name: "\u8D85\u7EA7\u6454\u89D2\u9E70\u4EBA",
      nameEn: "Mega Hawlucha",
      types: ["Fighting", "Flying"],
      stats: { hp: 78, attack: 137, defense: 100, spAtk: 74, spDef: 93, speed: 118 },
      height: 1,
      weight: 25,
      ability: "\u65E0\u9632\u5B88 (No Guard)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6454\u89D2\u9E70\u4EBA\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  718: [
    {
      id: 10116,
      name: "\u57FA\u683C\u5C14\u5FB7-\u7EC6\u80DE",
      nameEn: "Zygarde Cell",
      types: ["Dragon", "Ground"],
      stats: { hp: 5, attack: 5, defense: 5, spAtk: 5, spDef: 5, speed: 5 },
      height: 0.2,
      weight: 0.1,
      ability: "\u6C14\u573A\u7834\u574F (Aura Break)",
      description: "\u6784\u6210\u57FA\u683C\u5C14\u5FB7\u8EAB\u4F53\u7684\u96F6\u6563\u7EC6\u80DE\uFF0C\u904D\u5E03\u5728\u4E16\u754C\u5404\u5730\u3002\u6CA1\u6709\u81EA\u6211\u610F\u8BC6\u6216\u601D\u7EF4\uFF0C\u5728\u6838\u5FC3\u7684\u96C6\u7ED3\u6307\u4EE4\u4E0B\u80FD\u591F\u6C47\u805A\u53D8\u5F62\u3002"
    },
    {
      id: 10115,
      name: "\u57FA\u683C\u5C14\u5FB7-\u6838\u5FC3",
      nameEn: "Zygarde Core",
      types: ["Dragon", "Ground"],
      stats: { hp: 20, attack: 10, defense: 10, spAtk: 10, spDef: 10, speed: 30 },
      height: 0.2,
      weight: 0.1,
      ability: "\u6C14\u573A\u7834\u574F (Aura Break)",
      description: "\u57FA\u683C\u5C14\u5FB7\u5927\u8111\u4E00\u6837\u7684\u5B58\u5728\uFF0C\u4EC5\u6709\u6781\u5C11\u6570\u3002\u62E5\u6709\u81EA\u6211\u610F\u8BC6\u548C\u601D\u7EF4\uFF0C\u53EF\u901A\u8FC7\u5FC3\u7075\u611F\u5E94\u6307\u6325\u6563\u843D\u5728\u4E16\u754C\u5404\u5730\u7684\u7EC6\u80DE\uFF0C\u662F\u878D\u5408\u7684\u6838\u5FC3\u3002"
    },
    {
      id: 10118,
      name: "\u57FA\u683C\u5C14\u5FB7-10%\u5F62\u6001",
      nameEn: "Zygarde 10% Forme",
      types: ["Dragon", "Ground"],
      stats: { hp: 54, attack: 100, defense: 71, spAtk: 61, spDef: 85, speed: 115 },
      height: 1.2,
      weight: 33.5,
      ability: "\u7FA4\u805A\u53D8\u5F62 (Power Construct)",
      description: "\u57FA\u683C\u5C14\u5FB7\u7EC6\u80DE\u805A\u96C6\u4E8610%\u540E\u6240\u5F62\u6210\u7684\u72AC\u578B\u5F62\u6001\u3002\u80FD\u4EE5\u8D85\u8FC7100\u516C\u91CC\u7684\u65F6\u901F\u5728\u5927\u5730\u4E0A\u5954\u9A70\uFF0C\u5E76\u7528\u9510\u5229\u7684\u72AC\u9F7F\u538B\u5236\u654C\u4EBA\u3002"
    },
    {
      id: 10120,
      name: "\u57FA\u683C\u5C14\u5FB7-\u5B8C\u5168\u4F53\u5F62\u6001",
      nameEn: "Zygarde Complete Forme",
      types: ["Dragon", "Ground"],
      stats: { hp: 216, attack: 100, defense: 121, spAtk: 91, spDef: 125, speed: 85 },
      height: 4.5,
      weight: 610,
      ability: "\u7FA4\u805A\u53D8\u5F62 (Power Construct)",
      description: "\u57FA\u683C\u5C14\u5FB7\u7684\u5B8C\u5168\u4F53\uFF08100%\uFF09\u5F62\u6001\u3002\u5F53\u5B83\u5224\u65AD\u751F\u6001\u7CFB\u7EDF\u53D1\u751F\u5DE8\u53D8\u3001\u4EC5\u976050%\u5F62\u6001\u65E0\u6CD5\u5E94\u5BF9\u5371\u673A\u65F6\uFF0C\u4F1A\u5438\u7EB3\u6563\u843D\u5728\u4E16\u754C\u5404\u5730\u7684\u5168\u90E8\u7EC6\u80DE\uFF0C\u5C55\u73B0\u51FA\u538B\u5012\u6027\u7684\u751F\u547D\u529B\u4E0E\u6218\u6597\u529B\u3002"
    },
    {
      id: 10301,
      name: "\u8D85\u7EA7\u57FA\u683C\u5C14\u5FB7",
      nameEn: "Zygarde Mega",
      types: ["Dragon", "Ground"],
      stats: { hp: 216, attack: 70, defense: 91, spAtk: 216, spDef: 85, speed: 100 },
      height: 5,
      weight: 650,
      ability: "\u7FA4\u805A\u53D8\u5F62 (Power Construct)",
      description: "\u57FA\u683C\u5C14\u5FB7\u8D85\u8D8A\u6781\u9650\u7684\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u3002\u4F53\u5185\u6C47\u805A\u4E86\u6D69\u701A\u7684\u751F\u6001\u80FD\u91CF\uFF0C\u6563\u53D1\u51FA\u7480\u74A8\u593A\u76EE\u7684\u7EFF\u8272\u5149\u8F89\uFF0C\u5C55\u73B0\u51FA\u5236\u7EA6\u4E00\u5207\u7834\u574F\u4E4B\u529B\u7684\u795E\u5723\u59FF\u6001\u3002"
    }
  ],
  719: [
    {
      id: 10075,
      name: "\u8D85\u7EA7\u8482\u5B89\u5E0C",
      nameEn: "Mega Diancie",
      types: ["Rock", "Fairy"],
      stats: { hp: 50, attack: 160, defense: 110, spAtk: 160, spDef: 110, speed: 110 },
      height: 1.1,
      weight: 27.8,
      ability: "\u9B54\u6CD5\u955C (Magic Bounce)",
      description: "\u88AB\u79F0\u4E3A\u201C\u7687\u5BB6\u7C89\u94BB\u201D\u7684\u7EC8\u6781\u7F8E\u4E3D\u5B58\u5728\u3002\u8D85\u7EA7\u8FDB\u5316\u5C06\u5B83\u4E0B\u534A\u8EAB\u7684\u575A\u786C\u5CA9\u77F3\u5168\u90E8\u53D8\u4E3A\u4E86\u4E16\u754C\u4E0A\u6700\u7EAF\u51C0\u95EA\u8000\u7684\u7C89\u8272\u5DE8\u578B\u94BB\u77F3\u3002"
    }
  ],
  740: [
    {
      id: 10315,
      name: "\u8D85\u7EA7\u597D\u80DC\u6BDB\u87F9",
      nameEn: "Mega Crabominable",
      types: ["Fighting", "Ice"],
      stats: { hp: 97, attack: 157, defense: 122, spAtk: 62, spDef: 107, speed: 33 },
      height: 2.6,
      weight: 252.8,
      ability: "\u94C1\u62F3 (Iron Fist)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u597D\u80DC\u6BDB\u87F9\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  768: [
    {
      id: 10316,
      name: "\u8D85\u7EA7\u5177\u7532\u6B66\u8005",
      nameEn: "Mega Golisopod",
      types: ["Bug", "Steel"],
      stats: { hp: 75, attack: 150, defense: 175, spAtk: 70, spDef: 120, speed: 40 },
      height: 2.3,
      weight: 148,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5177\u7532\u6B66\u8005\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  780: [
    {
      id: 10302,
      name: "\u8D85\u7EA7\u8001\u7FC1\u9F99",
      nameEn: "Mega Drampa",
      types: ["Normal", "Dragon"],
      stats: { hp: 78, attack: 85, defense: 110, spAtk: 160, spDef: 116, speed: 36 },
      height: 3,
      weight: 240.5,
      ability: "\u6012\u706B\u51B2\u5929 (Berserk)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u8001\u7FC1\u9F99\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  800: [
    {
      id: 10155,
      name: "\u5948\u514B\u6D1B\u5179\u739B (\u9EC4\u660F\u4E4B\u9B03)",
      nameEn: "Necrozma (Dusk Mane)",
      types: ["Psychic", "Steel"],
      stats: { hp: 97, attack: 157, defense: 127, spAtk: 113, spDef: 109, speed: 77 },
      height: 3.8,
      weight: 460,
      ability: "\u68F1\u955C\u88C5\u7532 (Prism Armor)",
      description: "\u5948\u514B\u6D1B\u5179\u739B\u63A7\u5236\u4E86\u7D22\u5C14\u8FE6\u96F7\u6B27\u5E76\u5C06\u5176\u541E\u566C\u540E\u7684\u5F62\u6001\u3002\u4F1A\u5267\u70C8\u5730\u55B7\u5C04\u51FA\u9644\u7740\u5728\u53CC\u81C2\u53CA\u80CC\u90E8\u7684\u9ED1\u4F53\u80FD\u91CF\uFF0C\u5176\u7269\u7406\u7834\u574F\u529B\u91CF\u6781\u5176\u5E9E\u5927\uFF0C\u662F\u65E5\u98DF\u7684\u8C61\u5F81\u3002"
    },
    {
      id: 10156,
      name: "\u5948\u514B\u6D1B\u5179\u739B (\u62C2\u6653\u4E4B\u7FFC)",
      nameEn: "Necrozma (Dawn Wings)",
      types: ["Psychic", "Ghost"],
      stats: { hp: 97, attack: 113, defense: 109, spAtk: 157, spDef: 127, speed: 77 },
      height: 4.2,
      weight: 350,
      ability: "\u68F1\u955C\u88C5\u7532 (Prism Armor)",
      description: "\u5948\u514B\u6D1B\u5179\u739B\u63A7\u5236\u4E86\u9732\u5948\u96C5\u62C9\u5E76\u5C06\u5176\u541E\u566C\u540E\u7684\u5F62\u6001\u3002\u80CC\u90E8\u7684\u9ED1\u4F53\u7FBD\u7FFC\u80FD\u591F\u5C04\u51FA\u65E0\u9650\u5BC2\u706D\u7684\u9ED1\u5149\u3002\u5168\u8EAB\u6563\u53D1\u7740\u51B0\u51B7\u5B64\u50B2\u7684\u90AA\u6076\u6C14\u8D28\uFF0C\u662F\u6708\u98DF\u7684\u8C61\u5F81\u3002"
    },
    {
      id: 10157,
      name: "\u7A76\u6781\u5948\u514B\u6D1B\u5179\u739B",
      nameEn: "Ultra Necrozma",
      types: ["Psychic", "Dragon"],
      stats: { hp: 97, attack: 167, defense: 97, spAtk: 167, spDef: 97, speed: 129 },
      height: 7.5,
      weight: 230,
      ability: "\u8111\u6838\u4E4B\u529B (Neuroforce)",
      description: "\u5948\u514B\u6D1B\u5179\u739B\u5728\u5438\u6536\u4E86\u5E9E\u5927\u7684\u5149\u4E4B\u80FD\u91CF\u540E\uFF0C\u89E3\u653E\u4E86\u5176\u6700\u771F\u5B9E\u7684\u672C\u6E90\u4E4B\u59FF\u3002\u5168\u8EAB\u4E0A\u4E0B\u91CA\u653E\u7740\u8000\u773C\u593A\u76EE\u7684\u6781\u5149\uFF0C\u751A\u81F3\u80FD\u5C06\u5468\u56F4\u7684\u4E00\u5207\u7269\u8D28\u5728\u5FAE\u79D2\u5185\u878D\u5316\uFF0C\u529B\u91CF\u51CC\u9A7E\u4E8E\u4E00\u5207\u795E\u660E\u3002"
    }
  ],
  801: [
    {
      id: 10317,
      name: "\u8D85\u7EA7\u739B\u673A\u96C5\u5A1C",
      nameEn: "Mega Magearna",
      types: ["Steel", "Fairy"],
      stats: { hp: 80, attack: 125, defense: 115, spAtk: 170, spDef: 115, speed: 95 },
      height: 1.3,
      weight: 248.1,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u739B\u673A\u96C5\u5A1C\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10318,
      name: "\u8D85\u7EA7\u739B\u673A\u96C5\u5A1C(\u539F\u59CB)",
      nameEn: "Mega Magearna (Original)",
      types: ["Steel", "Fairy"],
      stats: { hp: 80, attack: 125, defense: 115, spAtk: 170, spDef: 115, speed: 95 },
      height: 1.3,
      weight: 248.1,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u739B\u673A\u96C5\u5A1C(\u539F\u59CB)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  807: [
    {
      id: 10319,
      name: "\u8D85\u7EA7\u6377\u62C9\u5965\u62C9",
      nameEn: "Mega Zeraora",
      types: ["Electric"],
      stats: { hp: 88, attack: 157, defense: 75, spAtk: 147, spDef: 80, speed: 153 },
      height: 1.5,
      weight: 44.5,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6377\u62C9\u5965\u62C9\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  870: [
    {
      id: 10303,
      name: "\u8D85\u7EA7\u5217\u9635\u5175",
      nameEn: "Mega Falinks",
      types: ["Fighting"],
      stats: { hp: 65, attack: 135, defense: 135, spAtk: 70, spDef: 65, speed: 100 },
      height: 1.6,
      weight: 99,
      ability: "\u4E0D\u670D\u8F93 (Defiant)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u5217\u9635\u5175\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  952: [
    {
      id: 10320,
      name: "\u8D85\u7EA7\u72E0\u8FA3\u6912",
      nameEn: "Mega Scovillain",
      types: ["Grass", "Fire"],
      stats: { hp: 65, attack: 138, defense: 85, spAtk: 138, spDef: 85, speed: 75 },
      height: 1.2,
      weight: 22,
      ability: "\u8F9B\u8FA3\u55B7\u96FE (Spicy Spray)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u72E0\u8FA3\u6912\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  970: [
    {
      id: 10321,
      name: "\u8D85\u7EA7\u6676\u5149\u82B1",
      nameEn: "Mega Glimmora",
      types: ["Rock", "Poison"],
      stats: { hp: 83, attack: 90, defense: 105, spAtk: 150, spDef: 96, speed: 101 },
      height: 2.8,
      weight: 77,
      ability: "\u9002\u5E94\u529B (Adaptability)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u6676\u5149\u82B1\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  978: [
    {
      id: 10322,
      name: "\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u5F2F\u66F2)",
      nameEn: "Mega Tatsugiri (Curly)",
      types: ["Dragon", "Water"],
      stats: { hp: 68, attack: 65, defense: 90, spAtk: 135, spDef: 125, speed: 92 },
      height: 0.6,
      weight: 24,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u5F2F\u66F2)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10323,
      name: "\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u4E0B\u5782)",
      nameEn: "Mega Tatsugiri (Droopy)",
      types: ["Dragon", "Water"],
      stats: { hp: 68, attack: 65, defense: 90, spAtk: 135, spDef: 125, speed: 92 },
      height: 0.6,
      weight: 24,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u4E0B\u5782)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    },
    {
      id: 10324,
      name: "\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u4F38\u957F)",
      nameEn: "Mega Tatsugiri (Stretchy)",
      types: ["Dragon", "Water"],
      stats: { hp: 68, attack: 65, defense: 90, spAtk: 135, spDef: 125, speed: 92 },
      height: 0.6,
      weight: 24,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u7C73\u7ACB\u9F99(\u4F38\u957F)\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ],
  998: [
    {
      id: 10325,
      name: "\u8D85\u7EA7\u621F\u810A\u9F99",
      nameEn: "Mega Baxcalibur",
      types: ["Dragon", "Ice"],
      stats: { hp: 115, attack: 175, defense: 117, spAtk: 105, spDef: 101, speed: 87 },
      height: 2.1,
      weight: 315,
      ability: "\u538B\u8FEB\u611F (Pressure)",
      description: "\u8D85\u7EA7\u8FDB\u5316\u5F62\u6001\u7684\u8D85\u7EA7\u621F\u810A\u9F99\u3002\u6CE8\u5165\u4E86\u5E9E\u5927\u7684\u8D85\u8FDB\u5316\u80FD\u91CF\uFF0C\u4F7F\u5176\u5404\u9879\u80FD\u529B\u90FD\u5F97\u5230\u4E86\u524D\u6240\u672A\u6709\u7684\u7A81\u7834\uFF0C\u5C55\u73B0\u51FA\u6781\u5176\u534E\u4E3D\u548C\u5F3A\u5927\u7684\u6218\u6597\u59FF\u6001\u3002"
    }
  ]
};

// src/data/evolutionChains.ts
var AUTO_EVOLUTION_CHAINS = {
  1: [1, 2, 3],
  2: [1, 2, 3],
  3: [1, 2, 3],
  4: [4, 5, 6],
  5: [4, 5, 6],
  6: [4, 5, 6],
  7: [7, 8, 9],
  8: [7, 8, 9],
  9: [7, 8, 9],
  10: [10, 11, 12],
  11: [10, 11, 12],
  12: [10, 11, 12],
  13: [13, 14, 15],
  14: [13, 14, 15],
  15: [13, 14, 15],
  16: [16, 17, 18],
  17: [16, 17, 18],
  18: [16, 17, 18],
  19: [19, 20],
  20: [19, 20],
  21: [21, 22],
  22: [21, 22],
  23: [23, 24],
  24: [23, 24],
  25: [172, 25, 26],
  26: [172, 25, 26],
  27: [27, 28],
  28: [27, 28],
  29: [29, 30, 31],
  30: [29, 30, 31],
  31: [29, 30, 31],
  32: [32, 33, 34],
  33: [32, 33, 34],
  34: [32, 33, 34],
  35: [173, 35, 36],
  36: [173, 35, 36],
  37: [37, 38],
  38: [37, 38],
  39: [174, 39, 40],
  40: [174, 39, 40],
  41: [41, 42, 169],
  42: [41, 42, 169],
  43: [43, 44, 45, 182],
  44: [43, 44, 45, 182],
  45: [43, 44, 45, 182],
  46: [46, 47],
  47: [46, 47],
  48: [48, 49],
  49: [48, 49],
  50: [50, 51],
  51: [50, 51],
  52: [52, 53, 863],
  53: [52, 53, 863],
  54: [54, 55],
  55: [54, 55],
  56: [56, 57, 979],
  57: [56, 57, 979],
  58: [58, 59],
  59: [58, 59],
  60: [60, 61, 62, 186],
  61: [60, 61, 62, 186],
  62: [60, 61, 62, 186],
  63: [63, 64, 65],
  64: [63, 64, 65],
  65: [63, 64, 65],
  66: [66, 67, 68],
  67: [66, 67, 68],
  68: [66, 67, 68],
  69: [69, 70, 71],
  70: [69, 70, 71],
  71: [69, 70, 71],
  72: [72, 73],
  73: [72, 73],
  74: [74, 75, 76],
  75: [74, 75, 76],
  76: [74, 75, 76],
  77: [77, 78],
  78: [77, 78],
  79: [79, 80, 199],
  80: [79, 80, 199],
  81: [81, 82, 462],
  82: [81, 82, 462],
  83: [83, 865],
  84: [84, 85],
  85: [84, 85],
  86: [86, 87],
  87: [86, 87],
  88: [88, 89],
  89: [88, 89],
  90: [90, 91],
  91: [90, 91],
  92: [92, 93, 94],
  93: [92, 93, 94],
  94: [92, 93, 94],
  95: [95, 208],
  96: [96, 97],
  97: [96, 97],
  98: [98, 99],
  99: [98, 99],
  100: [100, 101],
  101: [100, 101],
  102: [102, 103],
  103: [102, 103],
  104: [104, 105],
  105: [104, 105],
  106: [236, 106, 107, 237],
  107: [236, 106, 107, 237],
  108: [108, 463],
  109: [109, 110],
  110: [109, 110],
  111: [111, 112, 464],
  112: [111, 112, 464],
  113: [440, 113, 242],
  114: [114, 465],
  115: [115],
  116: [116, 117, 230],
  117: [116, 117, 230],
  118: [118, 119],
  119: [118, 119],
  120: [120, 121],
  121: [120, 121],
  122: [439, 122, 866],
  123: [123, 212, 900],
  124: [238, 124],
  125: [239, 125, 466],
  126: [240, 126, 467],
  127: [127],
  128: [128],
  129: [129, 130],
  130: [129, 130],
  131: [131],
  132: [132],
  133: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  134: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  135: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  136: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  137: [137, 233, 474],
  138: [138, 139],
  139: [138, 139],
  140: [140, 141],
  141: [140, 141],
  142: [142],
  143: [446, 143],
  144: [144],
  145: [145],
  146: [146],
  147: [147, 148, 149],
  148: [147, 148, 149],
  149: [147, 148, 149],
  150: [150],
  151: [151],
  152: [152, 153, 154],
  153: [152, 153, 154],
  154: [152, 153, 154],
  155: [155, 156, 157],
  156: [155, 156, 157],
  157: [155, 156, 157],
  158: [158, 159, 160],
  159: [158, 159, 160],
  160: [158, 159, 160],
  161: [161, 162],
  162: [161, 162],
  163: [163, 164],
  164: [163, 164],
  165: [165, 166],
  166: [165, 166],
  167: [167, 168],
  168: [167, 168],
  169: [41, 42, 169],
  170: [170, 171],
  171: [170, 171],
  172: [172, 25, 26],
  173: [173, 35, 36],
  174: [174, 39, 40],
  175: [175, 176, 468],
  176: [175, 176, 468],
  177: [177, 178],
  178: [177, 178],
  179: [179, 180, 181],
  180: [179, 180, 181],
  181: [179, 180, 181],
  182: [43, 44, 45, 182],
  183: [298, 183, 184],
  184: [298, 183, 184],
  185: [438, 185],
  186: [60, 61, 62, 186],
  187: [187, 188, 189],
  188: [187, 188, 189],
  189: [187, 188, 189],
  190: [190, 424],
  191: [191, 192],
  192: [191, 192],
  193: [193, 469],
  194: [194, 195, 980],
  195: [194, 195, 980],
  196: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  197: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  198: [198, 430],
  199: [79, 80, 199],
  200: [200, 429],
  201: [201],
  202: [360, 202],
  203: [203, 981],
  204: [204, 205],
  205: [204, 205],
  206: [206, 982],
  207: [207, 472],
  208: [95, 208],
  209: [209, 210],
  210: [209, 210],
  211: [211, 904],
  212: [123, 212, 900],
  213: [213],
  214: [214],
  215: [215, 461, 903],
  216: [216, 217, 901],
  217: [216, 217, 901],
  218: [218, 219],
  219: [218, 219],
  220: [220, 221, 473],
  221: [220, 221, 473],
  222: [222, 864],
  223: [223, 224],
  224: [223, 224],
  225: [225],
  226: [458, 226],
  227: [227],
  228: [228, 229],
  229: [228, 229],
  230: [116, 117, 230],
  231: [231, 232],
  232: [231, 232],
  233: [137, 233, 474],
  234: [234, 899],
  235: [235],
  236: [236, 106, 107, 237],
  237: [236, 106, 107, 237],
  238: [238, 124],
  239: [239, 125, 466],
  240: [240, 126, 467],
  241: [241],
  242: [440, 113, 242],
  243: [243],
  244: [244],
  245: [245],
  246: [246, 247, 248],
  247: [246, 247, 248],
  248: [246, 247, 248],
  249: [249],
  250: [250],
  251: [251],
  252: [252, 253, 254],
  253: [252, 253, 254],
  254: [252, 253, 254],
  255: [255, 256, 257],
  256: [255, 256, 257],
  257: [255, 256, 257],
  258: [258, 259, 260],
  259: [258, 259, 260],
  260: [258, 259, 260],
  261: [261, 262],
  262: [261, 262],
  263: [263, 264, 862],
  264: [263, 264, 862],
  265: [265, 266, 267, 268, 269],
  266: [265, 266, 267, 268, 269],
  267: [265, 266, 267, 268, 269],
  268: [265, 266, 267, 268, 269],
  269: [265, 266, 267, 268, 269],
  270: [270, 271, 272],
  271: [270, 271, 272],
  272: [270, 271, 272],
  273: [273, 274, 275],
  274: [273, 274, 275],
  275: [273, 274, 275],
  276: [276, 277],
  277: [276, 277],
  278: [278, 279],
  279: [278, 279],
  280: [280, 281, 282, 475],
  281: [280, 281, 282, 475],
  282: [280, 281, 282, 475],
  283: [283, 284],
  284: [283, 284],
  285: [285, 286],
  286: [285, 286],
  287: [287, 288, 289],
  288: [287, 288, 289],
  289: [287, 288, 289],
  290: [290, 291, 292],
  291: [290, 291, 292],
  292: [290, 291, 292],
  293: [293, 294, 295],
  294: [293, 294, 295],
  295: [293, 294, 295],
  296: [296, 297],
  297: [296, 297],
  298: [298, 183, 184],
  299: [299, 476],
  300: [300, 301],
  301: [300, 301],
  302: [302],
  303: [303],
  304: [304, 305, 306],
  305: [304, 305, 306],
  306: [304, 305, 306],
  307: [307, 308],
  308: [307, 308],
  309: [309, 310],
  310: [309, 310],
  311: [311],
  312: [312],
  313: [313],
  314: [314],
  315: [406, 315, 407],
  316: [316, 317],
  317: [316, 317],
  318: [318, 319],
  319: [318, 319],
  320: [320, 321],
  321: [320, 321],
  322: [322, 323],
  323: [322, 323],
  324: [324],
  325: [325, 326],
  326: [325, 326],
  327: [327],
  328: [328, 329, 330],
  329: [328, 329, 330],
  330: [328, 329, 330],
  331: [331, 332],
  332: [331, 332],
  333: [333, 334],
  334: [333, 334],
  335: [335],
  336: [336],
  337: [337],
  338: [338],
  339: [339, 340],
  340: [339, 340],
  341: [341, 342],
  342: [341, 342],
  343: [343, 344],
  344: [343, 344],
  345: [345, 346],
  346: [345, 346],
  347: [347, 348],
  348: [347, 348],
  349: [349, 350],
  350: [349, 350],
  351: [351],
  352: [352],
  353: [353, 354],
  354: [353, 354],
  355: [355, 356, 477],
  356: [355, 356, 477],
  357: [357],
  358: [433, 358],
  359: [359],
  360: [360, 202],
  361: [361, 362, 478],
  362: [361, 362, 478],
  363: [363, 364, 365],
  364: [363, 364, 365],
  365: [363, 364, 365],
  366: [366, 367, 368],
  367: [366, 367, 368],
  368: [366, 367, 368],
  369: [369],
  370: [370],
  371: [371, 372, 373],
  372: [371, 372, 373],
  373: [371, 372, 373],
  374: [374, 375, 376],
  375: [374, 375, 376],
  376: [374, 375, 376],
  377: [377],
  378: [378],
  379: [379],
  380: [380],
  381: [381],
  382: [382],
  383: [383],
  384: [384],
  385: [385],
  386: [386],
  387: [387, 388, 389],
  388: [387, 388, 389],
  389: [387, 388, 389],
  390: [390, 391, 392],
  391: [390, 391, 392],
  392: [390, 391, 392],
  393: [393, 394, 395],
  394: [393, 394, 395],
  395: [393, 394, 395],
  396: [396, 397, 398],
  397: [396, 397, 398],
  398: [396, 397, 398],
  399: [399, 400],
  400: [399, 400],
  401: [401, 402],
  402: [401, 402],
  403: [403, 404, 405],
  404: [403, 404, 405],
  405: [403, 404, 405],
  406: [406, 315, 407],
  407: [406, 315, 407],
  408: [408, 409],
  409: [408, 409],
  410: [410, 411],
  411: [410, 411],
  412: [412, 413, 414],
  413: [412, 413, 414],
  414: [412, 413, 414],
  415: [415, 416],
  416: [415, 416],
  417: [417],
  418: [418, 419],
  419: [418, 419],
  420: [420, 421],
  421: [420, 421],
  422: [422, 423],
  423: [422, 423],
  424: [190, 424],
  425: [425, 426],
  426: [425, 426],
  427: [427, 428],
  428: [427, 428],
  429: [200, 429],
  430: [198, 430],
  431: [431, 432],
  432: [431, 432],
  433: [433, 358],
  434: [434, 435],
  435: [434, 435],
  436: [436, 437],
  437: [436, 437],
  438: [438, 185],
  439: [439, 122, 866],
  440: [440, 113, 242],
  441: [441],
  442: [442],
  443: [443, 444, 445],
  444: [443, 444, 445],
  445: [443, 444, 445],
  446: [446, 143],
  447: [447, 448],
  448: [447, 448],
  449: [449, 450],
  450: [449, 450],
  451: [451, 452],
  452: [451, 452],
  453: [453, 454],
  454: [453, 454],
  455: [455],
  456: [456, 457],
  457: [456, 457],
  458: [458, 226],
  459: [459, 460],
  460: [459, 460],
  461: [215, 461, 903],
  462: [81, 82, 462],
  463: [108, 463],
  464: [111, 112, 464],
  465: [114, 465],
  466: [239, 125, 466],
  467: [240, 126, 467],
  468: [175, 176, 468],
  469: [193, 469],
  470: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  471: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  472: [207, 472],
  473: [220, 221, 473],
  474: [137, 233, 474],
  475: [280, 281, 282, 475],
  476: [299, 476],
  477: [355, 356, 477],
  478: [361, 362, 478],
  479: [479],
  480: [480],
  481: [481],
  482: [482],
  483: [483],
  484: [484],
  485: [485],
  486: [486],
  487: [487],
  488: [488],
  489: [489, 490],
  490: [489, 490],
  491: [491],
  492: [492],
  493: [493],
  494: [494],
  495: [495, 496, 497],
  496: [495, 496, 497],
  497: [495, 496, 497],
  498: [498, 499, 500],
  499: [498, 499, 500],
  500: [498, 499, 500],
  501: [501, 502, 503],
  502: [501, 502, 503],
  503: [501, 502, 503],
  504: [504, 505],
  505: [504, 505],
  506: [506, 507, 508],
  507: [506, 507, 508],
  508: [506, 507, 508],
  509: [509, 510],
  510: [509, 510],
  511: [511, 512],
  512: [511, 512],
  513: [513, 514],
  514: [513, 514],
  515: [515, 516],
  516: [515, 516],
  517: [517, 518],
  518: [517, 518],
  519: [519, 520, 521],
  520: [519, 520, 521],
  521: [519, 520, 521],
  522: [522, 523],
  523: [522, 523],
  524: [524, 525, 526],
  525: [524, 525, 526],
  526: [524, 525, 526],
  527: [527, 528],
  528: [527, 528],
  529: [529, 530],
  530: [529, 530],
  531: [531],
  532: [532, 533, 534],
  533: [532, 533, 534],
  534: [532, 533, 534],
  535: [535, 536, 537],
  536: [535, 536, 537],
  537: [535, 536, 537],
  538: [538],
  539: [539],
  540: [540, 541, 542],
  541: [540, 541, 542],
  542: [540, 541, 542],
  543: [543, 544, 545],
  544: [543, 544, 545],
  545: [543, 544, 545],
  546: [546, 547],
  547: [546, 547],
  548: [548, 549],
  549: [548, 549],
  550: [550, 902],
  551: [551, 552, 553],
  552: [551, 552, 553],
  553: [551, 552, 553],
  554: [554, 555],
  555: [554, 555],
  556: [556],
  557: [557, 558],
  558: [557, 558],
  559: [559, 560],
  560: [559, 560],
  561: [561],
  562: [562, 563, 867],
  563: [562, 563, 867],
  564: [564, 565],
  565: [564, 565],
  566: [566, 567],
  567: [566, 567],
  568: [568, 569],
  569: [568, 569],
  570: [570, 571],
  571: [570, 571],
  572: [572, 573],
  573: [572, 573],
  574: [574, 575, 576],
  575: [574, 575, 576],
  576: [574, 575, 576],
  577: [577, 578, 579],
  578: [577, 578, 579],
  579: [577, 578, 579],
  580: [580, 581],
  581: [580, 581],
  582: [582, 583, 584],
  583: [582, 583, 584],
  584: [582, 583, 584],
  585: [585, 586],
  586: [585, 586],
  587: [587],
  588: [588, 589],
  589: [588, 589],
  590: [590, 591],
  591: [590, 591],
  592: [592, 593],
  593: [592, 593],
  594: [594],
  595: [595, 596],
  596: [595, 596],
  597: [597, 598],
  598: [597, 598],
  599: [599, 600, 601],
  600: [599, 600, 601],
  601: [599, 600, 601],
  602: [602, 603, 604],
  603: [602, 603, 604],
  604: [602, 603, 604],
  605: [605, 606],
  606: [605, 606],
  607: [607, 608, 609],
  608: [607, 608, 609],
  609: [607, 608, 609],
  610: [610, 611, 612],
  611: [610, 611, 612],
  612: [610, 611, 612],
  613: [613, 614],
  614: [613, 614],
  615: [615],
  616: [616, 617],
  617: [616, 617],
  618: [618],
  619: [619, 620],
  620: [619, 620],
  621: [621],
  622: [622, 623],
  623: [622, 623],
  624: [624, 625, 983],
  625: [624, 625, 983],
  626: [626],
  627: [627, 628],
  628: [627, 628],
  629: [629, 630],
  630: [629, 630],
  631: [631],
  632: [632],
  633: [633, 634, 635],
  634: [633, 634, 635],
  635: [633, 634, 635],
  636: [636, 637],
  637: [636, 637],
  638: [638],
  639: [639],
  640: [640],
  641: [641],
  642: [642],
  643: [643],
  644: [644],
  645: [645],
  646: [646],
  647: [647],
  648: [648],
  649: [649],
  650: [650, 651, 652],
  651: [650, 651, 652],
  652: [650, 651, 652],
  653: [653, 654, 655],
  654: [653, 654, 655],
  655: [653, 654, 655],
  656: [656, 657, 658],
  657: [656, 657, 658],
  658: [656, 657, 658],
  659: [659, 660],
  660: [659, 660],
  661: [661, 662, 663],
  662: [661, 662, 663],
  663: [661, 662, 663],
  664: [664, 665, 666],
  665: [664, 665, 666],
  666: [664, 665, 666],
  667: [667, 668],
  668: [667, 668],
  669: [669, 670, 671],
  670: [669, 670, 671],
  671: [669, 670, 671],
  672: [672, 673],
  673: [672, 673],
  674: [674, 675],
  675: [674, 675],
  676: [676],
  677: [677, 678],
  678: [677, 678],
  679: [679, 680, 681],
  680: [679, 680, 681],
  681: [679, 680, 681],
  682: [682, 683],
  683: [682, 683],
  684: [684, 685],
  685: [684, 685],
  686: [686, 687],
  687: [686, 687],
  688: [688, 689],
  689: [688, 689],
  690: [690, 691],
  691: [690, 691],
  692: [692, 693],
  693: [692, 693],
  694: [694, 695],
  695: [694, 695],
  696: [696, 697],
  697: [696, 697],
  698: [698, 699],
  699: [698, 699],
  700: [133, 134, 135, 136, 196, 197, 470, 471, 700],
  701: [701],
  702: [702],
  703: [703],
  704: [704, 705, 706],
  705: [704, 705, 706],
  706: [704, 705, 706],
  707: [707],
  708: [708, 709],
  709: [708, 709],
  710: [710, 711],
  711: [710, 711],
  712: [712, 713],
  713: [712, 713],
  714: [714, 715],
  715: [714, 715],
  716: [716],
  717: [717],
  718: [718],
  719: [719],
  720: [720],
  721: [721],
  722: [722, 723, 724],
  723: [722, 723, 724],
  724: [722, 723, 724],
  725: [725, 726, 727],
  726: [725, 726, 727],
  727: [725, 726, 727],
  728: [728, 729, 730],
  729: [728, 729, 730],
  730: [728, 729, 730],
  731: [731, 732, 733],
  732: [731, 732, 733],
  733: [731, 732, 733],
  734: [734, 735],
  735: [734, 735],
  736: [736, 737, 738],
  737: [736, 737, 738],
  738: [736, 737, 738],
  739: [739, 740],
  740: [739, 740],
  741: [741],
  742: [742, 743],
  743: [742, 743],
  744: [744, 745],
  745: [744, 745],
  746: [746],
  747: [747, 748],
  748: [747, 748],
  749: [749, 750],
  750: [749, 750],
  751: [751, 752],
  752: [751, 752],
  753: [753, 754],
  754: [753, 754],
  755: [755, 756],
  756: [755, 756],
  757: [757, 758],
  758: [757, 758],
  759: [759, 760],
  760: [759, 760],
  761: [761, 762, 763],
  762: [761, 762, 763],
  763: [761, 762, 763],
  764: [764],
  765: [765],
  766: [766],
  767: [767, 768],
  768: [767, 768],
  769: [769, 770],
  770: [769, 770],
  771: [771],
  772: [772, 773],
  773: [772, 773],
  774: [774],
  775: [775],
  776: [776],
  777: [777],
  778: [778],
  779: [779],
  780: [780],
  781: [781],
  782: [782, 783, 784],
  783: [782, 783, 784],
  784: [782, 783, 784],
  785: [785],
  786: [786],
  787: [787],
  788: [788],
  789: [789, 790, 791, 792],
  790: [789, 790, 791, 792],
  791: [789, 790, 791, 792],
  792: [789, 790, 791, 792],
  793: [793],
  794: [794],
  795: [795],
  796: [796],
  797: [797],
  798: [798],
  799: [799],
  800: [800],
  801: [801],
  802: [802],
  803: [803, 804],
  804: [803, 804],
  805: [805],
  806: [806],
  807: [807],
  808: [808],
  809: [809],
  810: [810, 811, 812],
  811: [810, 811, 812],
  812: [810, 811, 812],
  813: [813, 814, 815],
  814: [813, 814, 815],
  815: [813, 814, 815],
  816: [816, 817, 818],
  817: [816, 817, 818],
  818: [816, 817, 818],
  819: [819, 820],
  820: [819, 820],
  821: [821, 822, 823],
  822: [821, 822, 823],
  823: [821, 822, 823],
  824: [824, 825, 826],
  825: [824, 825, 826],
  826: [824, 825, 826],
  827: [827, 828],
  828: [827, 828],
  829: [829, 830],
  830: [829, 830],
  831: [831, 832],
  832: [831, 832],
  833: [833, 834],
  834: [833, 834],
  835: [835, 836],
  836: [835, 836],
  837: [837, 838, 839],
  838: [837, 838, 839],
  839: [837, 838, 839],
  840: [840, 841, 842, 1011, 1019],
  841: [840, 841, 842, 1011, 1019],
  842: [840, 841, 842, 1011, 1019],
  843: [843, 844],
  844: [843, 844],
  845: [845],
  846: [846, 847],
  847: [846, 847],
  848: [848, 849],
  849: [848, 849],
  850: [850, 851],
  851: [850, 851],
  852: [852, 853],
  853: [852, 853],
  854: [854, 855],
  855: [854, 855],
  856: [856, 857, 858],
  857: [856, 857, 858],
  858: [856, 857, 858],
  859: [859, 860, 861],
  860: [859, 860, 861],
  861: [859, 860, 861],
  862: [263, 264, 862],
  863: [52, 53, 863],
  864: [222, 864],
  865: [83, 865],
  866: [439, 122, 866],
  867: [562, 563, 867],
  868: [868, 869],
  869: [868, 869],
  870: [870],
  871: [871],
  872: [872, 873],
  873: [872, 873],
  874: [874],
  875: [875],
  876: [876],
  877: [877],
  878: [878, 879],
  879: [878, 879],
  880: [880],
  881: [881],
  882: [882],
  883: [883],
  884: [884, 1018],
  885: [885, 886, 887],
  886: [885, 886, 887],
  887: [885, 886, 887],
  888: [888],
  889: [889],
  890: [890],
  891: [891, 892],
  892: [891, 892],
  893: [893],
  894: [894],
  895: [895],
  896: [896],
  897: [897],
  898: [898],
  899: [234, 899],
  900: [123, 212, 900],
  901: [216, 217, 901],
  902: [550, 902],
  903: [215, 461, 903],
  904: [211, 904],
  905: [905],
  906: [906, 907, 908],
  907: [906, 907, 908],
  908: [906, 907, 908],
  909: [909, 910, 911],
  910: [909, 910, 911],
  911: [909, 910, 911],
  912: [912, 913, 914],
  913: [912, 913, 914],
  914: [912, 913, 914],
  915: [915, 916],
  916: [915, 916],
  917: [917, 918],
  918: [917, 918],
  919: [919, 920],
  920: [919, 920],
  921: [921, 922, 923],
  922: [921, 922, 923],
  923: [921, 922, 923],
  924: [924, 925],
  925: [924, 925],
  926: [926, 927],
  927: [926, 927],
  928: [928, 929, 930],
  929: [928, 929, 930],
  930: [928, 929, 930],
  931: [931],
  932: [932, 933, 934],
  933: [932, 933, 934],
  934: [932, 933, 934],
  935: [935, 936, 937],
  936: [935, 936, 937],
  937: [935, 936, 937],
  938: [938, 939],
  939: [938, 939],
  940: [940, 941],
  941: [940, 941],
  942: [942, 943],
  943: [942, 943],
  944: [944, 945],
  945: [944, 945],
  946: [946, 947],
  947: [946, 947],
  948: [948, 949],
  949: [948, 949],
  950: [950],
  951: [951, 952],
  952: [951, 952],
  953: [953, 954],
  954: [953, 954],
  955: [955, 956],
  956: [955, 956],
  957: [957, 958, 959],
  958: [957, 958, 959],
  959: [957, 958, 959],
  960: [960, 961],
  961: [960, 961],
  962: [962],
  963: [963, 964],
  964: [963, 964],
  965: [965, 966],
  966: [965, 966],
  967: [967],
  968: [968],
  969: [969, 970],
  970: [969, 970],
  971: [971, 972],
  972: [971, 972],
  973: [973],
  974: [974, 975],
  975: [974, 975],
  976: [976],
  977: [977],
  978: [978],
  979: [56, 57, 979],
  980: [194, 195, 980],
  981: [203, 981],
  982: [206, 982],
  983: [624, 625, 983],
  984: [984],
  985: [985],
  986: [986],
  987: [987],
  988: [988],
  989: [989],
  990: [990],
  991: [991],
  992: [992],
  993: [993],
  994: [994],
  995: [995],
  996: [996, 997, 998],
  997: [996, 997, 998],
  998: [996, 997, 998],
  999: [999, 1e3],
  1e3: [999, 1e3],
  1001: [1001],
  1002: [1002],
  1003: [1003],
  1004: [1004],
  1005: [1005],
  1006: [1006],
  1007: [1007],
  1008: [1008],
  1009: [1009],
  1010: [1010],
  1011: [840, 841, 842, 1011, 1019],
  1012: [1012, 1013],
  1013: [1012, 1013],
  1014: [1014],
  1015: [1015],
  1016: [1016],
  1017: [1017],
  1018: [884, 1018],
  1019: [840, 841, 842, 1011, 1019],
  1020: [1020],
  1021: [1021],
  1022: [1022],
  1023: [1023],
  1024: [1024],
  1025: [1025]
};

// src/data/descriptions.ts
var AUTO_DESCRIPTIONS = {
  1: "\u5728\u51FA\u751F\u540E\u7684\u4E00\u6BB5\u65F6\u95F4\u5185\uFF0C\u5B83\u4F1A\u5438\u6536\u80CC\u4E0A\u79CD\u5B50\u91CC\u50A8\u5B58\u7740\u7684\u8425\u517B\u6210\u957F\u3002",
  2: "\u6C90\u6D74\u5728\u9633\u5149\u4E0B\u8D8A\u4E45\uFF0C\u8EAB\u4F53\u5185\u4F1A\u6D8C\u51FA\u8D8A\u591A\u529B\u91CF\uFF0C\u80CC\u4E0A\u7684\u82B1\u82DE\u4E5F\u4F1A\u6E10\u6E10\u6210\u957F\u3002",
  3: "\u82B1\u6735\u6563\u53D1\u51FA\u7684\u8FF7\u4EBA\u9999\u5473\u80FD\u5B89\u629A\u6FC0\u52A8\u7684\u5FC3\u60C5\uFF0C\u751A\u81F3\u6D88\u5F2D\u6597\u4E89\u3002",
  4: "\u751F\u4E0B\u6765\u7684\u65F6\u5019\uFF0C\u5C3E\u5DF4\u4E0A\u5C31\u6709\u706B\u7130\u5728\u71C3\u70E7\u3002\u706B\u7130\u7184\u706D\u65F6\uFF0C\u5B83\u7684\u751F\u547D\u4E5F\u4F1A\u7ED3\u675F\u3002",
  5: "\u5982\u679C\u5B83\u5728\u6218\u6597\u4E2D\u4EA2\u594B\u8D77\u6765\uFF0C\u5C31\u4F1A\u55B7\u51FA\u707C\u70ED\u7684\u706B\u7130\uFF0C\u628A\u5468\u56F4\u7684\u4E1C\u897F\u70E7\u5F97\u4E00\u5E72\u4E8C\u51C0\u3002",
  6: "\u80FD\u7528\u7FC5\u8180\u98DE\u5230\u8DDD\u5730\u9762 \uFF11\uFF14\uFF10\uFF10\u7C73\u7684\u9AD8\u5EA6\u3002\u4F1A\u5410\u51FA\u9AD8\u6E29\u706B\u7130\u3002",
  7: "\u5F53\u5B83\u9047\u5230\u5371\u9669\u7684\u65F6\u5019\uFF0C\u4F1A\u5C06\u56DB\u80A2\u6536\u56DE\u9F9F\u58F3\u91CC\u4FDD\u62A4\u81EA\u5DF1\uFF0C\u540C\u65F6\u4ECE\u5634\u91CC\u55B7\u51FA\u6C34\u6765\u3002",
  8: "\u4F1A\u7075\u5DE7\u5730\u6446\u52A8\u81EA\u5DF1\u6BDB\u8338\u8338\u7684\u8033\u6735\u548C\u5C3E\u5DF4\uFF0C\u501F\u6B64\u5728\u6C34\u4E2D\u4FDD\u6301\u5E73\u8861\u3002",
  9: "\u4ECE\u9F9F\u58F3\u4E0A\u7684\u5927\u70AE\u91CC\u653E\u51FA\u7684\u55B7\u5C04\u6C34\u6D41\u8DB3\u4EE5\u8D2F\u7A7F\u539A\u5B9E\u7684\u94C1\u677F\u3002",
  10: "\u522B\u770B\u5B83\u7684\u811A\u5F88\u77ED\uFF0C\u56E0\u4E3A\u662F\u5438\u76D8\uFF0C\u6240\u4EE5\u65E0\u8BBA\u662F\u659C\u5761\u8FD8\u662F\u5899\u58C1\u90FD\u80FD\u8F7B\u677E\u524D\u8FDB\u3002",
  11: "\u867D\u7136\u6709\u575A\u786C\u7684\u5916\u58F3\uFF0C\u56E0\u4E3A\u58F3\u91CC\u7684\u8EAB\u4F53\u5F88\u8F6F\uFF0C\u6240\u4EE5\u65E0\u6CD5\u62B5\u6297\u5F3A\u529B\u7684\u653B\u51FB\u3002",
  12: "\u6BCF\u5929\u90FD\u5FD9\u7740\u91C7\u96C6\u82B1\u871C\u3002\u4E60\u60EF\u5F80\u817F\u90E8\u7684\u7EC6\u6BDB\u4E0A\u6D82\u6EE1\u82B1\u871C\uFF0C\u7136\u540E\u5E26\u56DE\u5DE2\u7A74\u91CC\u3002",
  13: "\u5934\u4E0A\u957F\u6709\u5C16\u9510\u7684\u9488\u3002\u5B83\u559C\u6B22\u85CF\u5728\u68EE\u6797\u6216\u8349\u4E1B\u91CC\u5927\u91CF\u541E\u98DF\u6811\u53F6\u3002",
  14: "\u867D\u7136\u51E0\u4E4E\u52A8\u4E5F\u52A8\u4E0D\u4E86\uFF0C\u4F46\u662F\u5982\u679C\u9047\u5230\u4E86\u5371\u9669\uFF0C\u6709\u65F6\u4F3C\u4E4E\u4F1A\u7AD6\u8D77\u6BD2\u523A\u6765\u53CD\u6297\u3002",
  15: "\u5B83\u4F1A\u7528\u53CC\u624B\u548C\u5C3E\u90E8\u7684\uFF13\u6839\u6BD2\u9488\u53CD\u590D\u523A\u4F24\u654C\u4EBA\u3002",
  16: "\u6027\u683C\u6C89\u7740\u51B7\u9759\uFF0C\u5373\u4F7F\u53D7\u5230\u653B\u51FB\u4E5F\u5F88\u5C11\u53CD\u51FB\uFF0C\u53EA\u4F1A\u671D\u5BF9\u624B\u626C\u8D77\u6C99\u5B50\u4FDD\u62A4\u81EA\u5DF1\u3002",
  17: "\u62E5\u6709\u8D85\u7FA4\u7684\u4F53\u529B\uFF0C\u800C\u4E14\u98DE\u7FD4\u8303\u56F4\u5E7F\uFF0C\u7ECF\u5E38\u98DE\u5230\u5F88\u8FDC\u7684\u5730\u65B9\u5BFB\u627E\u98DF\u7269\u3002",
  18: "\u4EE5\uFF12\u9A6C\u8D6B\u7684\u98DE\u884C\u901F\u5EA6\u6765\u89C5\u98DF\u3002\u5B83\u5DE8\u5927\u7684\u722A\u5B50\u662F\u975E\u5E38\u4EE4\u4EBA\u60E7\u6015\u7684\u6B66\u5668\u3002",
  19: "\u95E8\u7259\u4F1A\u7EC8\u751F\u751F\u957F\u3002\u4F46\u8981\u662F\u957F\u5F97\u592A\u957F\uFF0C\u5C31\u4F1A\u56E0\u65E0\u6CD5\u8FDB\u98DF\u800C\u997F\u6B7B\u3002",
  20: "\u636E\u8BF4\u4F1A\u7528\u540E\u811A\u4E0A\u5C0F\u5C0F\u7684\u8E7C\u6CC5\u6C34\u6E21\u6D77\uFF0C\u7A7F\u8D8A\u5C9B\u5C7F\u6765\u8EB2\u907F\u654C\u4EBA\u7684\u8FFD\u51FB\u3002",
  21: "\u751F\u6027\u9C81\u83BD\uFF0C\u53EA\u8981\u662F\u4E3A\u4E86\u4FDD\u62A4\u81EA\u5DF1\u7684\u9886\u5730\uFF0C\u5373\u4FBF\u5BF9\u624B\u662F\u5927\u578B\u5B9D\u53EF\u68A6\uFF0C\u4E5F\u4ECD\u4F1A\u51B2\u5411\u5BF9\u624B\u3002",
  22: "\u5728\u5927\u5634\u96C0\u7684\u9886\u5730\u4E0A\u62FF\u7740\u98DF\u7269\u8D70\u52A8\u53EF\u662F\u76F8\u5F53\u5371\u9669\u7684\u3002\u98DF\u7269\u8F6C\u773C\u95F4\u5C31\u4F1A\u88AB\u62A2\u8D70\u3002",
  23: "\u751A\u81F3\u53EF\u4EE5\u901A\u8FC7\u8BA9\u989A\u8131\u4F4D\u6765\u541E\u98DF\u6BD4\u81EA\u5DF1\u66F4\u5927\u7684\u730E\u7269\u3002\u8FDB\u98DF\u540E\u5C31\u4F1A\u8737\u7F29\u8D77\u8EAB\u4F53\u8FDB\u884C\u4F11\u606F\u3002",
  24: "\u6839\u636E\u6700\u65B0\u7684\u7814\u7A76\u663E\u793A\uFF0C\u5B83\u4EEC\u8179\u90E8\u7684\u82B1\u7EB9\u6709\u7740 \uFF12\uFF10\u79CD\u4EE5\u4E0A\u4E0D\u540C\u7684\u56FE\u6848\u3002",
  25: "\u76AE\u5361\u4E18\u4EEC\u628A\u5C3E\u5DF4\u8D34\u5728\u4E00\u8D77\u4EA4\u6362\u7535\u6D41\uFF0C\u5176\u5B9E\u662F\u5728\u4E92\u76F8\u6253\u62DB\u547C\u3002",
  26: "\u5982\u679C\u7535\u56CA\u7A7A\u4E86\uFF0C\u5B83\u5C31\u4F1A\u76F4\u76F4\u5730\u7AD6\u8D77\u5C3E\u5DF4\uFF0C\u6536\u96C6\u7A7A\u6C14\u4E2D\u7684\u7535\u6D41\u3002",
  27: "\u4F1A\u5728\u5730\u4E0A\u6316\u6D1E\u5EFA\u9020\u5DE2\u7A74\u3002\u6316\u6D1E\u65F6\uFF0C\u5373\u4FBF\u9047\u5230\u5730\u91CC\u7684\u575A\u786C\u5CA9\u77F3\uFF0C\u4E5F\u80FD\u7528\u5C16\u9510\u7684\u722A\u5B50\u5F04\u788E\u540E\u7EE7\u7EED\u6316\u8FDB\u3002",
  28: "\u4F1A\u5C06\u9510\u5229\u7684\u722A\u5B50\u94A9\u5728\u6811\u4E0A\u722C\u6811\u3002\u8FD9\u662F\u4E3A\u4E86\u8BBE\u6CD5\u4F7F\u6811\u679C\u6389\u843D\uFF0C\u5206\u7ED9\u7B49\u5728\u6811\u4E0B\u7684\u7A7F\u5C71\u9F20\u4EEC\u3002",
  29: "\u7528\u575A\u786C\u7684\u95E8\u7259\u54AC\u788E\u6811\u679C\u5403\u3002\u548C\u96C4\u6027\u76F8\u6BD4\uFF0C\u89D2\u7684\u5C16\u7AEF\u7A0D\u5706\u4E00\u4E9B\u3002",
  30: "\u5982\u679C\u65CF\u7FA4\u9047\u5230\u4E86\u5371\u9669\uFF0C\u4F1A\u548C\u4F19\u4F34\u4EEC\u56E2\u7ED3\u8D77\u6765\uFF0C\u65BD\u5C55\u51FA\u8D85\u97F3\u6CE2\u5927\u5408\u5531\u3002",
  31: "\u628A\u5B69\u5B50\u653E\u5728\u80CC\u4E0A\u523A\u4E0E\u523A\u7684\u7A7A\u9699\u91CC\u6765\u54C4\u5B83\u4EEC\u3002\u5728\u8FD9\u65F6\u7EDD\u5BF9\u4E0D\u4F1A\u91CA\u653E\u6BD2\u7D20\u3002",
  32: "\u8EAB\u6750\u867D\u5C0F\uFF0C\u5374\u6027\u683C\u52C7\u6562\u3002\u4E3A\u4E86\u4FDD\u62A4\u76F8\u597D\u7684\u96CC\u6027\uFF0C\u4F1A\u4E0D\u987E\u751F\u547D\u679C\u6562\u5730\u6218\u6597\u3002",
  33: "\u795E\u7ECF\u654F\u611F\uFF0C\u52A8\u4E0D\u52A8\u5C31\u6253\u67B6\u3002\u4F53\u5185\u7684\u80BE\u4E0A\u817A\u7D20\u4E00\u589E\u52A0\uFF0C\u6BD2\u7D20\u7684\u6D53\u5EA6\u4E5F\u4F1A\u63D0\u9AD8\u3002",
  34: "\u4EE5\u529B\u91CF\u4E3A\u50B2\u7684\u5B9D\u53EF\u68A6\u3002\u7528\u81EA\u5DF1\u7684\u7C97\u5C3E\u5DF4\u548C\u8FDE\u94BB\u77F3\u90FD\u80FD\u51FB\u788E\u7684\u89D2\uFF0C\u8C6A\u723D\u5730\u6218\u6597\u3002",
  35: "\u56E0\u53EF\u7231\u7684\u4E3E\u6B62\u548C\u53EB\u58F0\u800C\u5E7F\u53D7\u6B22\u8FCE\u7684\u5B9D\u53EF\u68A6\u3002\u4E0D\u8FC7\u5F88\u5C11\u88AB\u4EBA\u53D1\u73B0\u3002",
  36: "\u542C\u89C9\u7075\u654F\uFF0C\u8FDE\uFF11\u516C\u91CC\u4EE5\u5916\u9488\u843D\u5730\u7684\u58F0\u97F3\u90FD\u542C\u5F97\u89C1\uFF0C\u56E0\u6B64\u5E73\u65F6\u4F1A\u5F85\u5728\u5B89\u9759\u7684\u5730\u65B9\u3002",
  37: "\u968F\u7740\u8EAB\u4F53\u7684\u6210\u957F\uFF0C\uFF16\u6839\u5C3E\u5DF4\u7684\u6BDB\u53D1\u4E5F\u4F1A\u53D8\u5F97\u66F4\u6F02\u4EAE\u3002\u7D27\u7D27\u62B1\u7740\u5B83\u65F6\u80FD\u611F\u5230\u5FAE\u5FAE\u7684\u6E29\u6696\u3002",
  38: "\u806A\u660E\u4F36\u4FD0\uFF0C\u4F46\u7231\u8BB0\u4EC7\u3002\u636E\u8BF4\u5982\u679C\u6562\u4E71\u6293\u5B83\u7684\u5C3E\u5DF4\uFF0C\u5B83\u5C31\u4F1A\u7F20\u7740\u4F60\u4F5C\u795F\uFF11\uFF10\uFF10\uFF10\u5E74\u3002",
  39: "\u80FD\u591F\u968F\u610F\u6539\u53D8\u58F0\u97F3\u7684\u6CE2\u957F\uFF0C\u5531\u51FA\u542C\u4E86\u7EDD\u5BF9\u4F1A\u72AF\u56F0\u7684\u795E\u5947\u65CB\u5F8B\u3002",
  40: "\u4EE5\u81EA\u5DF1\u7EC6\u817B\u7684\u4F53\u6BDB\u4E3A\u50B2\u3002\u5C24\u5176\u662F\u989D\u5934\u4E0A\u7684\u5377\u6BDB\uFF0C\u66F4\u662F\u6709\u7740\u5929\u5802\u822C\u7684\u6781\u81F4\u89E6\u611F\u3002",
  41: "\u6816\u606F\u5728\u6652\u4E0D\u5230\u9633\u5149\u7684\u6D1E\u7A9F\u91CC\u3002\u5230\u4E86\u65E9\u6668\u4FBF\u4F1A\u548C\u540C\u4F34\u805A\u96C6\u8D77\u6765\uFF0C\u4E00\u8FB9\u4E92\u76F8\u53D6\u6696\u4E00\u8FB9\u7761\u89C9\u3002",
  42: "\u7528\u5C0F\u800C\u7075\u6D3B\u7684\u811A\u8D70\u8DEF\u3002\u4F1A\u6084\u6084\u63A5\u8FD1\u6B63\u5728\u7761\u89C9\u7684\u730E\u7269\uFF0C\u7528\u5C16\u7259\u54AC\u4F4F\u5BF9\u65B9\u5438\u53D6\u8840\u6DB2\u3002",
  43: "\u767D\u5929\u4F1A\u4E3A\u8EB2\u907F\u592A\u9633\u800C\u94BB\u5165\u51C9\u723D\u7684\u5730\u4E0B\u3002\u4F1A\u901A\u8FC7\u6C90\u6D74\u6708\u5149\u6210\u957F\u3002",
  44: "\u96CC\u854A\u4F1A\u6563\u53D1\u4E00\u79CD\u6781\u5176\u5F3A\u70C8\u7684\u6076\u81ED\uFF0C\u80FD\u8BA9\uFF12\u516C\u91CC\u8FDC\u7684\u4EBA\u660F\u5012\u3002",
  45: "\u867D\u7136\u82B1\u74E3\u8D8A\u5927\uFF0C\u5C31\u80FD\u653E\u51FA\u8D8A\u591A\u7684\u82B1\u7C89\uFF0C\u4F46\u8FD9\u6837\u8111\u888B\u4F1A\u53D8\u6C89\uFF0C\u5BB9\u6613\u75B2\u5026\u3002",
  46: "\u53EF\u80FD\u662F\u6E7F\u6C14\u4E0D\u591F\uFF0C\u4E5F\u53EF\u80FD\u662F\u8425\u517B\u4E0D\u8DB3\uFF0C\u53CD\u6B63\u963F\u7F57\u62C9\u7684\u6D3E\u62C9\u65AF\u80CC\u4E0A\u7684\u8611\u83C7\u90FD\u957F\u5F97\u4E0D\u600E\u4E48\u6837\u3002",
  47: "\u5E95\u4E0B\u7684\u866B\u5B50\u57FA\u672C\u4E0A\u6B7B\u4E86\uFF0C\u771F\u6B63\u7684\u672C\u4F53\u662F\u80CC\u4E0A\u7684\u8611\u83C7\u3002\u5982\u679C\u8611\u83C7\u6389\u4E0B\u6765\uFF0C\u5B83\u5C31\u4E0D\u4F1A\u52A8\u4E86\u3002",
  48: "\u5728\u660E\u4EAE\u7684\u5730\u65B9\u4F60\u4FBF\u80FD\u53D1\u73B0\u5B83\u5177\u6709\u96F7\u8FBE\u529F\u80FD\u7684\u5927\u773C\u5176\u5B9E\u662F\u7531\u8BB8\u591A\u4E2A\u5C0F\u773C\u775B\u805A\u96C6\u800C\u6210\u7684\u3002",
  49: "\u5982\u679C\u4E0D\u5C0F\u5FC3\u628A\u5B83\u7FC5\u8180\u4E0A\u7684\u9CDE\u7C89\u6CBE\u5230\u4E86\u8EAB\u4E0A\uFF0C\u90A3\u4E0D\u4F46\u4F1A\u5F88\u96BE\u53BB\u9664\uFF0C\u66F4\u7CDF\u7684\u662F\u6BD2\u7D20\u4E5F\u4F1A\u4ECE\u90A3\u91CC\u6E17\u5165\u3002",
  50: "\u5728\u5730\u4E0B\u8F83\u6D45\u7684\u5730\u65B9\u79FB\u52A8\u3002\u88AB\u5B83\u6316\u6398\u8FC7\u7684\u5730\u9762\u4F1A\u9F13\u8D77\u6765\uFF0C\u6240\u4EE5\u975E\u5E38\u5BB9\u6613\u53D1\u73B0\u3002",
  51: "\u4E09\u80DE\u80CE\u7684\u5730\u9F20\uFF0C\u62E5\u6709\u80FD\u591F\u6316\u6398\u5230\u5730\u4E0B\uFF11\uFF10\uFF10\u516C\u91CC\u6DF1\u7684\u6F5C\u529B\u3002\u6CA1\u4EBA\u77E5\u9053\u5B83\u5728\u5730\u4E0B\u7684\u90E8\u5206\u7A76\u7ADF\u957F\u6210\u4EC0\u4E48\u6837\u5B50\u3002",
  52: "\u4E3A\u4E86\u4E0D\u5F04\u810F\u989D\u5934\u4E0A\u7684\u91D1\u5E01\uFF0C\u4F1A\u5E38\u5E38\u6D17\u8138\u3002\u548C\u4F3D\u52D2\u5C14\u7684\u55B5\u55B5\u5173\u7CFB\u4E0D\u597D\u3002",
  53: "\u62E5\u6709\u4F18\u96C5\u9AD8\u8D35\u7684\u8EAB\u59FF\u3002\u4E0E\u91CE\u86EE\u7684\u55B5\u5934\u76EE\u6027\u683C\u4E0D\u5408\uFF0C\u4E92\u76F8\u770B\u4E0D\u8D77\u5BF9\u65B9\u3002",
  54: "\u5934\u75DB\u4F1A\u968F\u7740\u538B\u529B\u9010\u6E10\u7D2F\u79EF\u800C\u4E0D\u65AD\u52A0\u5267\u3002\u4F1A\u7528\u5F3A\u5927\u7684\u5FF5\u529B\u51FB\u57AE\u5468\u56F4\u7684\u4E00\u5207\u3002",
  55: "\u53E4\u8001\u7684\u6545\u4E8B\u4E2D\u8BF4\uFF0C\u5B83\u4F1A\u628A\u6C61\u67D3\u6CB3\u6C34\u7684\u4EBA\u7C7B\u62D6\u8FDB\u6C34\u4E2D\u5E26\u8D70\u3002",
  56: "\u8BE5\u5B9D\u53EF\u68A6\u4F1A\u56E0\u4E00\u70B9\u5C0F\u4E8B\u800C\u7ACB\u523B\u52A8\u6012\u3002\u7531\u4E8E\u4E0D\u4F1A\u79EF\u7D2F\u538B\u529B\uFF0C\u6240\u4EE5\u80FD\u6D3B\u76F8\u5F53\u957F\u7684\u65F6\u95F4\u3002",
  57: "\u5B83\u4E0D\u4F1A\u539F\u8C05\u6FC0\u6012\u5B83\u7684\u4EBA\u6216\u5B9D\u53EF\u68A6\uFF0C\u4F1A\u6301\u7EED\u5730\u8FFD\u51FB\u5BF9\u65B9\u3002\u5C31\u7B97\u628A\u5BF9\u65B9\u63CD\u5F97\u65E0\u6CD5\u52A8\u5F39\u4E5F\u4F9D\u7136\u4E0D\u4F1A\u539F\u8C05\u5BF9\u65B9\u3002",
  58: "\u6027\u683C\u5FE0\u8BDA\u3002\u4E3A\u4E86\u4FDD\u62A4\u81EA\u5DF1\u7684\u8BAD\u7EC3\u5BB6\uFF0C\u4F1A\u62FC\u547D\u5730\u671D\u5BF9\u624B\u72C2\u5420\u3002",
  59: "\u4ECE\u53E4\u65F6\u5019\u8D77\u5C31\u662F\u4FD8\u83B7\u4E86\u4F17\u591A\u4EBA\u5FC3\u7684\u7F8E\u4E3D\u5B9D\u53EF\u68A6\u3002\u80FD\u50CF\u98DE\u4E00\u6837\u8F7B\u5DE7\u5730\u5954\u8DD1\u3002",
  60: "\u5728\u6C34\u6D41\u6E4D\u6025\u7684\u6CB3\u91CC\uFF0C\u4F1A\u628A\u539A\u539A\u7684\u5634\u5507\u50CF\u5438\u76D8\u90A3\u6837\u7D27\u7D27\u5438\u5728\u5CA9\u77F3\u4E0A\u907F\u514D\u88AB\u51B2\u8D70\u3002",
  61: "\u6D41\u51FA\u7684\u6C57\u662F\u9ECF\u6ED1\u7684\u7C98\u6DB2\u72B6\u3002\u5373\u4F7F\u88AB\u654C\u4EBA\u6349\u4F4F\uFF0C\u4E5F\u80FD\u54E7\u6E9C\u4E00\u4E0B\u6ED1\u8D70\u9003\u8131\u3002",
  62: "\u9664\u4E86\u6E38\u6CF3\u8FD8\u64C5\u957F\u683C\u6597\u6280\u3002\u80FD\u7528\u7ECF\u8FC7\u953B\u70BC\u7684\u624B\u81C2\u4F7F\u51FA\u8C6A\u8FC8\u5F3A\u529B\u7684\u62F3\u51FB\u3002",
  63: "\u80FD\u591F\u5728\u7761\u68A6\u4E2D\u4F7F\u51FA\u77AC\u95F4\u79FB\u52A8\u3002\u636E\u8BF4\u5B83\u7761\u5F97\u8D8A\u719F\uFF0C\u5C31\u80FD\u79FB\u52A8\u5230\u8D8A\u9065\u8FDC\u7684\u5730\u65B9\u3002",
  64: "\u5FF5\u529B\u7684\u5A01\u529B\u5927\u5F97\u60CA\u4EBA\u3002\u4F1A\u628A\u7CBE\u795E\u529B\u91CF\u50A8\u5B58\u5728\u989D\u5934\u7684\u661F\u661F\u91CC\uFF0C\u4EE5\u5907\u8FDB\u5316\u4E4B\u9700\u3002",
  65: "\u4F1A\u64CD\u7EB5\u5F3A\u5927\u7684\u8D85\u80FD\u529B\u3002\u636E\u8BF4\u5B83\u53CC\u624B\u63E1\u7740\u7684\u6C64\u52FA\u5C31\u662F\u7528\u90A3\u529B\u91CF\u5236\u9020\u51FA\u6765\u7684\u3002",
  66: "\u65F6\u65F6\u523B\u523B\u90FD\u5145\u6EE1\u529B\u91CF\u3002\u7531\u4E8E\u4F53\u529B\u8FC7\u5269\u800C\u53BB\u4E3E\u8D77\u5CA9\u77F3\u6D88\u78E8\u65F6\u95F4\uFF0C\u4E5F\u56E0\u6B64\u53D8\u5F97\u66F4\u5F3A\u3002",
  67: "\u6709\u7740\u4E0D\u4F1A\u75B2\u52B3\u7684\u5F3A\u97E7\u8089\u4F53\u3002\u4F1A\u53BB\u5E2E\u52A9\u4EBA\u7C7B\u5B8C\u6210\u4F8B\u5982\u642C\u8FD0\u6C89\u91CD\u884C\u674E\u4E4B\u7C7B\u7684\u5DE5\u4F5C\u3002",
  68: "\uFF14\u53EA\u624B\u81C2\u5728\u601D\u8003\u4E4B\u524D\u5C31\u4F1A\u53CD\u5C04\u6027\u5730\u884C\u52A8\uFF0C\u4F7F\u51FA\u591A\u53D1\u62F3\u51FB\u3002",
  69: "\u559C\u6B22\u6E29\u5EA6\u9AD8\uFF0C\u6709\u4E00\u5B9A\u6E7F\u5EA6\u7684\u5730\u65B9\u3002\u5B83\u4F1A\u7528\u8EAB\u4E0A\u7684\u85E4\u8513\u6293\u5C0F\u866B\u6765\u5403\u3002",
  70: "\u5B83\u5728\u809A\u5B50\u997F\u7684\u65F6\u5019\u4F1A\u541E\u6389\u5468\u56F4\u4F1A\u52A8\u7684\u4E1C\u897F\uFF0C\u5206\u6CCC\u6EB6\u89E3\u6DB2\u8BA9\u5176\u81F4\u547D\u3002",
  71: "\u7528\u82B1\u871C\u7684\u9999\u5473\u5F15\u8BF1\u730E\u7269\u3002\u636E\u8BF4\u88AB\u5B83\u541E\u5165\u5634\u91CC\u7684\u4E1C\u897F\uFF0C\u53EA\u89811\u5929\u5C31\u4F1A\u6EB6\u89E3\u5230\u8FDE\u9AA8\u5934\u90FD\u4E0D\u5269\u3002",
  72: "\u8EAB\u4F53\u7684\u5927\u90E8\u5206\u7531\u6C34\u7EC4\u6210\u3002\u5728\u6D77\u4E2D\uFF0C\u4F1A\u548C\u6D77\u6C34\u6DF7\u4E3A\u4E00\u4F53\uFF0C\u975E\u5E38\u96BE\u4EE5\u53D1\u73B0\u3002",
  73: "\uFF18\uFF10\u6839\u89E6\u624B\u4F38\u7F29\u81EA\u5982\u3002\u4F1A\u50CF\u6492\u7F51\u90A3\u6837\u4F38\u5F00\u89E6\u624B\u6293\u4F4F\u730E\u7269\u5E76\u523A\u5165\u6BD2\u9488\u3002",
  74: "\u6D3B\u4E86\u5F88\u4E45\u7684\u5C0F\u62F3\u77F3\u5728\u8EAB\u4E0A\u7684\u89D2\u88AB\u78E8\u5E73\u540E\u4F1A\u53D8\u5F97\u5706\u6EDA\u6EDA\u7684\u3002\u6027\u683C\u4E5F\u975E\u5E38\u7684\u51B7\u9759\u5E73\u7A33\u3002",
  75: "\u4F1A\u722C\u4E0A\u5C71\u5D16\u524D\u5F80\u5C71\u9876\u3002\u5230\u8FBE\u5C71\u9876\u540E\uFF0C\u4F1A\u7ACB\u523B\u6CBF\u7740\u6765\u65F6\u7684\u5C71\u8DEF\u6EDA\u4E0B\u53BB\u3002",
  76: "\u5E74\u8001\u540E\u5C31\u4E0D\u4F1A\u8715\u76AE\u4E86\u3002\u6D3B\u8FC7\u4E86\u6F2B\u957F\u5C81\u6708\u7684\u9686\u9686\u5CA9\u8EAB\u4E0A\u7684\u5916\u76AE\u4F1A\u957F\u6EE1\u82D4\u85D3\u53D8\u6210\u7EFF\u8272\u3002",
  77: "\u5F97\u5230\u4E86\u5C0F\u706B\u9A6C\u8BA4\u53EF\u7684\u4EBA\uFF0C\u5728\u89E6\u6478\u5B83\u71C3\u70E7\u7740\u7684\u9B03\u6BDB\u65F6\u4E0D\u4F1A\u89C9\u5F97\u70EB\u624B\uFF0C\u771F\u662F\u4E0D\u53EF\u601D\u8BAE\u3002",
  78: "\u5954\u8DD1\u901F\u5EA6\u6700\u5FEB\u7684\u70C8\u7130\u9A6C\u4F1A\u6210\u4E3A\u9996\u9886\uFF0C\u51B3\u5B9A\u65CF\u7FA4\u524D\u5F80\u7684\u5730\u70B9\u548C\u5954\u8DD1\u901F\u5EA6\u3002",
  79: "\u628A\u5C3E\u5DF4\u6CE1\u5728\u6C34\u91CC\u540E\u4F1A\u6709\u751C\u5473\u6E17\u51FA\uFF0C\u56E0\u6B64\u5B83\u4F1A\u4EE5\u5C3E\u5DF4\u4E3A\u8BF1\u9975\u5438\u5F15\u5B9D\u53EF\u68A6\u5E76\u5C06\u5176\u9493\u8D77\u3002",
  80: "\u56E0\u4E3A\u88AB\u5927\u820C\u8D1D\u54AC\u4F4F\u800C\u53D7\u5230\u7684\u523A\u6FC0\u4F7F\u5B83\u53D8\u5F97\u80FD\u591F\u4E24\u8DB3\u76F4\u7ACB\u884C\u8D70\u3002\u5F53\u5927\u820C\u8D1D\u79BB\u5F00\u540E\uFF0C\u5B83\u4F3C\u4E4E\u5C31\u4F1A\u53D8\u56DE\u5446\u5446\u517D\u3002",
  81: "\u9760\u5403\u7535\u6765\u7EF4\u6301\u751F\u547D\u3002\u4F1A\u4E00\u8FB9\u4ECE\u5DE6\u53F3\u4E24\u8FB9\u7684\u7EC4\u4EF6\u653E\u5C04\u7535\u78C1\u6CE2\u4E00\u8FB9\u5728\u7A7A\u4E2D\u98DE\u884C\u3002",
  82: "\u4F1A\u4E0D\u65AD\u91CA\u653E\u5F88\u5F3A\u7684\u7684\u78C1\u529B\u3002\u5728\u4E09\u5408\u4E00\u78C1\u602A\u63A5\u8FD1\u65F6\uFF0C\u5927\u591A\u6570\u7535\u8111\u90FD\u4F1A\u53D1\u751F\u5F02\u5E38\u60C5\u51B5\u3002",
  83: "\u7528\u690D\u7269\u7684\u830E\u6765\u6218\u6597\u3002\u830E\u7684\u6325\u821E\u65B9\u5F0F\u5B58\u5728\u7740\u597D\u51E0\u79CD\u4E0D\u540C\u7684\u6D41\u6D3E\u3002",
  84: "\u7FBD\u6BDB\u8F83\u77ED\u6240\u4EE5\u4E0D\u64C5\u957F\u98DE\u884C\uFF0C\u4F46\u662F\u62E5\u6709\u53D1\u8FBE\u7684\u53CC\u811A\uFF0C\u80FD\u591F\u4EE5\u5F88\u5FEB\u7684\u901F\u5EA6\u5954\u8DD1\u3002",
  85: "\u7531\u561F\u561F\u7684\u67D0\u4E2A\u5934\u5206\u88C2\u51FA\u7684\u53D8\u79CD\u3002\u4EE560\u5343\u7C73\u7684\u65F6\u901F\u5728\u8349\u539F\u4E0A\u5954\u8DD1\u3002",
  86: "\u4EBA\u4EEC\u4E00\u76F4\u4EE5\u4E3A\u5B83\u53EA\u751F\u6D3B\u5728\u5BD2\u51B7\u7684\u6D77\u57DF\u3002\u5B83\u51FA\u73B0\u5728\u963F\u7F57\u62C9\u7684\u539F\u56E0\u662F\u4E2A\u8C1C\u3002",
  87: "\u80FD\u4EE5\uFF18\u8282\u7684\u901F\u5EA6\u5728\u6D77\u91CC\u6E38\u52A8\uFF0C\u5E76\u641C\u5BFB\u80FD\u5F53\u505A\u730E\u7269\u7684\u5B9D\u53EF\u68A6\u3002\u7279\u522B\u559C\u6B22\u5403\u5F31\u4E01\u9C7C\u3002",
  88: "\u8BDE\u751F\u4E8E\u6D77\u5E95\u7684\u6C61\u6CE5\u3002\u5728\u5E72\u51C0\u7684\u5730\u65B9\uFF0C\u5B83\u5C31\u4F1A\u56E0\u4F53\u5185\u7684\u7EC6\u83CC\u65E0\u6CD5\u589E\u957F\u800C\u6B7B\u53BB\u3002",
  89: "\u98DF\u7269\u53D8\u5C11\u6570\u91CF\u4E5F\u4F1A\u6025\u5267\u51CF\u5C11\u3002\u4E3A\u4E86\u9632\u6B62\u5B83\u706D\u7EDD\uFF0C\u4EBA\u4EEC\u5F00\u59CB\u4E86\u5236\u9020\u4EBA\u5DE5\u6C61\u6CE5\u6C60\u3002",
  90: "\u575A\u786C\u7684\u58F3\u80FD\u53CD\u5F39\u4EFB\u4F55\u653B\u51FB\u3002\u58F3\u6253\u5F00\u65F6\uFF0C\u5982\u679C\u91CC\u9762\u7684\u90E8\u5206\u53D7\u5230\u653B\u51FB\uFF0C\u5C31\u4F1A\u53D8\u5F97\u5F88\u8106\u5F31\u3002",
  91: "\u4E00\u65E6\u5B83\u628A\u58F3\u95ED\u4E0A\uFF0C\u65E0\u8BBA\u662F\u62E5\u6709\u4EC0\u4E48\u6837\u602A\u529B\u7684\u4EBA\u90FD\u65E0\u6CD5\u5C06\u5176\u6253\u5F00\u3002",
  92: "\u80FD\u7528\u7A00\u8584\u6C14\u4F53\u72B6\u7684\u8EAB\u4F53\u6F5C\u5165\u4EFB\u4F55\u5730\u65B9\uFF0C\u4F46\u53EA\u8981\u8D77\u98CE\u5C31\u4F1A\u88AB\u5439\u8DD1\u3002",
  93: "\u5982\u679C\u9ED1\u6697\u4E2D\u7A7A\u7A7A\u5982\u4E5F\uFF0C\u4F46\u4F60\u5374\u611F\u89C9\u88AB\u4EC0\u4E48\u76EF\u4E0A\u4E86\uFF0C\u90A3\u4E48\u9B3C\u65AF\u901A\u4E00\u5B9A\u5C31\u5728\u90A3\u91CC\u3002",
  94: "\u636E\u8BF4\u5B83\u4F1A\u4E3A\u4E86\u593A\u53D6\u5C71\u4E2D\u9047\u96BE\u8005\u7684\u751F\u547D\u800C\u4ECE\u9ED1\u6697\u4E2D\u51FA\u73B0\u3002",
  95: "\u5F2F\u66F2\u626D\u52A8\u5DE8\u5927\u7ED3\u5B9E\u7684\u8EAB\u4F53\uFF0C\u4EE5\u65F6\u901F\uFF18\uFF10\u516C\u91CC\u7684\u731B\u70C8\u52B2\u5934\u5411\u524D\u6316\u8FDB\u3002",
  96: "\u80FD\u5728\u5A31\u4E50\u8BBE\u65BD\u7684\u9644\u8FD1\u89C1\u5230\u5176\u8EAB\u5F71\u3002\u4F1A\u5077\u5403\u90A3\u665A\u5B69\u5B50\u4EEC\u6240\u505A\u7684\u7F8E\u68A6\u3002",
  97: "\u751F\u6D3B\u5728\u963F\u7F57\u62C9\u7684\u5F15\u68A6\u8C98\u4EBA\u7684\u76EE\u6807\u4E3B\u8981\u662F\u6811\u6795\u5C3E\u718A\u3002\u4EBA\u5012\u4E0D\u600E\u4E48\u4F1A\u6210\u4E3A\u53D7\u5BB3\u8005\u3002",
  98: "\u5982\u679C\u5371\u9669\u903C\u8FD1\uFF0C\u5C31\u4F1A\u4ECE\u5634\u91CC\u5410\u51FA\u6CE1\u6CAB\u5305\u88F9\u5168\u8EAB\uFF0C\u8BA9\u8EAB\u4F53\u770B\u8D77\u6765\u66F4\u5927\u3002",
  99: "\u5DE8\u5927\u7684\u94B3\u5B50\u7834\u574F\u529B\u5341\u8DB3\uFF0C\u4F46\u662F\u56E0\u4E3A\u592A\u8FC7\u6C89\u91CD\uFF0C\u4E0D\u6218\u6597\u7684\u65F6\u5019\u5C31\u5F88\u788D\u4E8B\u3002",
  100: "\u636E\u8BF4\u5B83\u4E0E\u7CBE\u7075\u7403\u76F8\u4F3C\u7684\u5916\u5F62\u5176\u5B9E\u662F\u5B83\u7684\u4FDD\u62A4\u8272\uFF0C\u4F46\u5B83\u5F88\u5BB9\u6613\u81EA\u7206\u8FD9\u4E00\u70B9\u4E5F\u51FA\u4EBA\u610F\u6599\u3002",
  101: "\u53EA\u8981\u53D7\u5230\u4E00\u70B9\u649E\u51FB\uFF0C\u5C31\u4F1A\u7531\u4E8E\u4F53\u5185\u7684\u7535\u80FD\u6EA2\u51FA\u5BFC\u81F4\u7206\u70B8\u3002",
  102: "\uFF16\u53EA\u4E0D\u5728\u4E00\u8D77\u5C31\u4E0D\u5B89\u5FC3\u3002\u54EA\u6015\u53EA\u662F\u5C11\u4E86\uFF11\u53EA\uFF0C\u90FD\u4F1A\u9A6C\u4E0A\u60F3\u8981\u9003\u8DD1\u3002",
  103: "\uFF13\u4E2A\u8111\u888B\u8054\u5408\u8D77\u6765\u80FD\u4F7F\u51FA\u5F3A\u5927\u7684\u7CBE\u795E\u529B\u91CF\u3002\u5929\u6C14\u53D8\u9634\u65F6\u52A8\u4F5C\u4F1A\u53D8\u5F97\u8FDF\u949D\u3002",
  104: "\u5B83\u5934\u4E0A\u6234\u7740\u6B7B\u53BB\u6BCD\u4EB2\u7684\u5934\u9AA8\u3002\u867D\u7136\u4E5F\u4F1A\u56E0\u60B2\u4F24\u7684\u68A6\u5883\u800C\u54ED\u6CE3\uFF0C\u4F46\u6BCF\u6D41\u4E00\u6B21\u6CEA\uFF0C\u90FD\u4F1A\u53D8\u5F97\u66F4\u52A0\u575A\u5F3A\u3002",
  105: "\u8FDB\u5316\u540E\uFF0C\u4E0E\u539F\u672C\u6234\u5728\u5934\u4E0A\u7684\u6BCD\u4EB2\u5934\u9AA8\u5B8C\u5168\u878D\u4E3A\u4E00\u4F53\uFF0C\u800C\u4E14\u6027\u683C\u4E5F\u53D8\u5F97\u5341\u5206\u51F6\u66B4\u3002",
  106: "\u817F\u80FD\u81EA\u7531\u5730\u4F38\u7F29\uFF0C\u5373\u4F7F\u79BB\u5F97\u5F88\u8FDC\uFF0C\u4E5F\u80FD\u628A\u5BF9\u624B\u8E22\u98DE\u3002",
  107: "\u6253\u51FA\u7684\u62F3\u51FB\u751A\u81F3\u80FD\u5288\u5F00\u7A7A\u6C14\u3002\u4F46\u653B\u51FB\uFF13\u5206\u949F\u540E\uFF0C\u5B83\u4F3C\u4E4E\u5C31\u4F1A\u60F3\u4F11\u606F\u4E00\u4E0B\u3002",
  108: "\u4E3B\u8981\u4EE5\u866B\u5B9D\u53EF\u68A6\u4E3A\u98DF\u3002\u4F1A\u7528\u957F\u957F\u7684\u820C\u5934\u8214\u5BF9\u624B\uFF0C\u7B49\u5BF9\u624B\u9EBB\u75F9\u540E\u5C06\u5176\u6574\u4E2A\u541E\u4E0B\u3002",
  109: "\u6C61\u6D4A\u7684\u7A7A\u6C14\u662F\u5B83\u7684\u7F8E\u5473\u5927\u9910\u3002\u636E\u8BF4\u5728\u6614\u65E5\u7684\u4F3D\u52D2\u5C14\u5730\u533A\u66FE\u7ECF\u5B58\u5728\u7740\u66F4\u591A\u7684\u74E6\u65AF\u5F39\u3002",
  110: "\u867D\u7136\u5438\u5165\u7A7A\u6C14\u7684\u529B\u91CF\u7A0D\u5F31\u4E8E\u4F3D\u52D2\u5C14\u7684\u53CC\u5F39\u74E6\u65AF\uFF0C\u5236\u9020\u51FA\u7684\u6BD2\u7D20\u5374\u66F4\u52A0\u5F3A\u529B\u3002",
  111: "\u8111\u5B50\u91CC\u53EA\u80FD\u8BB0\u4F4F\u4E00\u4EF6\u4E8B\u3002\u4E00\u65E6\u5F00\u59CB\u731B\u51B2\uFF0C\u4E0D\u7BA1\u7406\u7531\u662F\u4EC0\u4E48\u90FD\u4F1A\u5F88\u5FEB\u611F\u5230\u65E0\u6240\u8C13\u800C\u5FD8\u6389\u3002",
  112: "\u5168\u8EAB\u88AB\u94E0\u7532\u822C\u7684\u76AE\u80A4\u4FDD\u62A4\u7740\u3002\u751A\u81F3\u80FD\u5728\uFF12\uFF10\uFF10\uFF10\u5EA6\u7684\u7194\u5CA9\u91CC\u751F\u5B58\u3002",
  113: "\u539F\u672C\u52A8\u4F5C\u8FDF\u7F13\u3002\u4E3A\u4E86\u4FDD\u62A4\u86CB\u4E0D\u88AB\u62A2\u8D70\uFF0C\u9003\u8DD1\u7684\u901F\u5EA6\u624D\u53D8\u5FEB\u4E86\u3002",
  114: "\u85E4\u8513\u6709\u7740\u72EC\u7279\u7684\u9999\u6C14\u3002\u5728\u4F3D\u52D2\u5C14\u7684\u90E8\u5206\u5730\u533A\u88AB\u5F53\u505A\u9999\u8349\u4F7F\u7528\u3002",
  115: "\u636E\u8BB0\u8F7D\uFF0C\u66FE\u6709\u6CA1\u5B69\u5B50\u7684\u888B\u517D\u5C06\u9047\u96BE\u4EBA\u7C7B\u7684\u5C0F\u5B69\u629A\u517B\u957F\u5927\u3002",
  116: "\u4F1A\u50CF\u8DF3\u821E\u4E00\u6837\u5728\u6C34\u4E2D\u6E38\u52A8\u4EE5\u5236\u9020\u6F29\u6DA1\u3002\u4F5C\u4E3A\u5A31\u4E50\uFF0C\u4F1A\u548C\u4F19\u4F34\u6BD4\u62FC\u8C01\u7684\u6F29\u6DA1\u66F4\u5927\u3002",
  117: "\u5634\u5DF4\u867D\u7136\u7EC6\uFF0C\u5438\u5F15\u529B\u5374\u5F88\u5F3A\u3002\u5C31\u7B97\u662F\u6BD4\u5634\u5DF4\u8FD8\u5927\u7684\u730E\u7269\uFF0C\u4E5F\u80FD\u4E00\u77AC\u95F4\u5438\u8FDB\u5634\u91CC\u5403\u6389\u3002",
  118: "\u80CC\u9CCD\u548C\u5C3E\u9CCD\u50CF\u808C\u8089\u90A3\u6837\u53D1\u8FBE\u3002\u80FD\u591F\u4EE5 \uFF15\u8282\u7684\u901F\u5EA6\u5728\u6C34\u4E2D\u6E38\u6CF3\u3002",
  119: "\u91D1\u9C7C\u738B\u4E4B\u6240\u4EE5\u4F1A\u7528\u89D2\u6316\u7A7F\u6CB3\u5E95\u7684\u5CA9\u77F3\u6765\u7B51\u5DE2\uFF0C\u662F\u4E3A\u4E86\u9632\u6B62\u4EA7\u4E0B\u7684\u5375\u88AB\u6C34\u6D41\u51B2\u8D70\u3002",
  120: "\u867D\u7136\u4F1A\u906D\u5230\u9C7C\u5B9D\u53EF\u68A6\u7684\u5544\u98DF\uFF0C\u4F46\u8EAB\u4F53\u5373\u4F7F\u88AB\u54AC\u6389\u4E00\u5757\u4E5F\u80FD\u9A6C\u4E0A\u518D\u751F\uFF0C\u6240\u4EE5\u5B8C\u5168\u4E0D\u5728\u610F\u3002",
  121: "\u4F1A\u9AD8\u901F\u65CB\u8F6C\u7740\u8EAB\u4F53\u4E00\u8FB9\u6E38\u6CF3\u4E00\u8FB9\u5438\u6536\u5FAE\u5C0F\u7684\u6D6E\u6E38\u751F\u7269\u3002",
  122: "\u64C5\u957F\u8868\u6F14\u9ED8\u5267\u3002\u7528\u624B\u6307\u653E\u51FA\u7684\u6CE2\u52A8\u5236\u9020\u5899\u58C1\uFF0C\u4FDD\u62A4\u81EA\u5DF1\u514D\u4E8E\u5927\u591A\u6570\u653B\u51FB\u3002",
  123: "\u5982\u679C\u5728\u68EE\u6797\u4E2D\u53D1\u73B0\u67D0\u4E2A\u5730\u65B9\u6709\u5927\u91CF\u6811\u6728\u88AB\u780D\u5012\uFF0C\u5C31\u8BF4\u660E\u90A3\u91CC\u662F\u98DE\u5929\u87B3\u8782\u7684\u9886\u5730\u3002",
  124: "\u4F3D\u52D2\u5C14\u7684\u8FF7\u5507\u59D0\u5916\u8868\u9753\u4E3D\uFF0C\u62E5\u6709\u7EA4\u7EC6\u53EB\u58F0\u7684\u4E5F\u4E0D\u5728\u5C11\u6570\uFF0C\u751A\u81F3\u6709\u4E3A\u5176\u7740\u8FF7\u7684\u7C89\u4E1D\u3002",
  125: "\u66B4\u98CE\u96E8\u6765\u4E34\u65F6\uFF0C\u5B83\u4EEC\u5C31\u4F1A\u96C6\u7ED3\u5728\u9AD8\u9AD8\u7684\u5927\u6811\u5468\u56F4\uFF0C\u8010\u5FC3\u5730\u7B49\u5F85\u843D\u96F7\u3002",
  126: "\u5168\u8EAB\u65F6\u523B\u90FD\u5728\u71C3\u70E7\u3002\u5927\u5BB6\u8BA4\u4E3A\u5B83\u662F\u5F15\u53D1\u706B\u707E\u7684\u539F\u56E0\u4E4B\u4E00\uFF0C\u975E\u5E38\u60E7\u6015\u5B83\u3002",
  127: "\u7528\u89D2\u5939\u4F4F\u730E\u7269\u540E\uFF0C\u4E0D\u662F\u76F4\u63A5\u628A\u5BF9\u65B9\u5207\u6210\u4E24\u534A\uFF0C\u5C31\u662F\u5F3A\u884C\u628A\u5BF9\u65B9\u6254\u98DE\u3002",
  128: "\u6816\u606F\u5728\u4F3D\u52D2\u5C14\u7684\u80AF\u6CF0\u7F57\u6027\u683C\u66B4\u8E81\uFF0C\u51B3\u4E0D\u5141\u8BB8\u4EBA\u7C7B\u9A91\u5728\u81EA\u5DF1\u7684\u80CC\u4E0A\u3002",
  129: "\u53C8\u5F31\u53C8\u53EF\u601C\u7684\u5B9D\u53EF\u68A6\u3002\u5728\u6C34\u6D41\u6BD4\u8F83\u5FEB\u7684\u5730\u65B9\u53EA\u80FD\u4EFB\u51ED\u81EA\u5DF1\u88AB\u6C34\u51B2\u8D70\u3002",
  130: "\u5C31\u7B97\u662F\u5728\u72C2\u98CE\u66B4\u96E8\u4E2D\uFF0C\u53EA\u8981\u53D1\u72C2\u7684\u66B4\u9CA4\u9F99\u51FA\u73B0\uFF0C\u4E00\u5207\u90FD\u4F1A\u88AB\u5B83\u70E7\u6BC1\u6B86\u5C3D\u3002",
  131: "\u5341\u5206\u8010\u5BD2\uFF0C\u4E0D\u754F\u51B0\u6D77\u3002\u76AE\u80A4\u6ED1\u6ED1\u7684\uFF0C\u6478\u4E0A\u53BB\u4F1A\u6709\u70B9\u51C9\u3002",
  132: "\u5F53\u4E24\u53EA\u767E\u53D8\u602A\u76F8\u9047\u7684\u65F6\u5019\uFF0C\u4E3A\u4E86\u80FD\u53D8\u6210\u548C\u5BF9\u65B9\u76F8\u540C\u7684\u6837\u5B50\uFF0C\u5B83\u4EEC\u52A8\u8D77\u6765\u4F1A\u6BD4\u5E73\u5E38\u66F4\u52A0\u5267\u70C8\u3002",
  133: "\u7531\u4E8E\u4E0D\u7A33\u5B9A\u7684\u9057\u4F20\u57FA\u56E0\uFF0C\u8574\u542B\u7740\u5404\u79CD\u5404\u6837\u8FDB\u5316\u53EF\u80FD\u6027\u7684\u7279\u6B8A\u5B9D\u53EF\u68A6\u3002",
  134: "\u8EAB\u4F53\u7EC6\u80DE\u7684\u7ED3\u6784\u4E0E\u6C34\u5206\u5B50\u76F8\u4F3C\u3002\u5B83\u80FD\u548C\u6C34\u878D\u4E3A\u4E00\u4F53\uFF0C\u8BA9\u522B\u4EBA\u65E0\u6CD5\u770B\u89C1\u5B83\u3002",
  135: "\u80FD\u591F\u5438\u5165\u7A7A\u6C14\u4E2D\u7684\u8D1F\u79BB\u5B50\uFF0C\u6709\u65F6\u4F1A\u5410\u51FA\u5927\u7EA6\u6709 \uFF11\uFF10\uFF10\uFF10\uFF10\u4F0F\u7279\u7684\u9AD8\u538B\u7535\u3002",
  136: "\u4F1A\u5C06\u5438\u5165\u7684\u7A7A\u6C14\u7684\u4E00\u90E8\u5206\u4F20\u9001\u5230\u81EA\u5DF1\u4F53\u5185\u7684\u706B\u56CA\u91CC\uFF0C\u5236\u9020\u51FA\uFF11\uFF17\uFF10\uFF10\u5EA6\u7684\u706B\u7130\u3002",
  137: "\u8FD1\u5E74\u6765\u5341\u5206\u6D3B\u8DC3\u4E8E\u7535\u8111\u7A7A\u95F4\u3002\u5230\u5904\u68C0\u67E5\u6709\u6CA1\u6709\u53EF\u7591\u7684\u6570\u636E\u3002",
  138: "\u5DF2\u7ECF\u706D\u7EDD\u7684\u53E4\u4EE3\u5B9D\u53EF\u68A6\u3002\u4F9D\u9760\uFF11\uFF10\u53EA\u811A\u6765\u5212\u6C34\uFF0C\u5728\u6C34\u4E2D\u8F7B\u76C8\u5730\u6E38\u66F3\u3002",
  139: "\u62E5\u6709\u8DB3\u4EE5\u54AC\u788E\u5CA9\u77F3\u7684\u950B\u5229\u7259\u9F7F\uFF0C\u4F46\u662F\u80FD\u591F\u88AD\u51FB\u7684\u730E\u7269\u4EC5\u9650\u89E6\u624B\u53EF\u4EE5\u4F38\u5C55\u7684\u8303\u56F4\u4E4B\u5185\u3002",
  140: "\u867D\u7136\u5B58\u5728\u5DF2\u7ECF\u706D\u7EDD\u7684\u8BF4\u6CD5\uFF0C\u4F46\u636E\u8BF4\u5728\u4E00\u90E8\u5206\u5730\u533A\u8FD8\u662F\u7ECF\u5E38\u80FD\u89C1\u5230\u5B83\u7684\u8EAB\u5F71\u3002",
  141: "\u706D\u7EDD\u7684\u539F\u56E0\u5C1A\u4E0D\u660E\u786E\u3002\u66FE\u7ECF\u6816\u606F\u5728\u6E29\u6696\u7684\u5927\u6D77\uFF0C\u662F\u6027\u683C\u6B8B\u66B4\u7684\u53E4\u4EE3\u5B9D\u53EF\u68A6\u3002",
  142: "\u957F\u7740\u952F\u5B50\u822C\u7684\u7259\u9F7F\u3002\u751A\u81F3\u8FDE\u94A2\u5C5E\u6027\u5B9D\u53EF\u68A6\u7684\u76AE\u80A4\u90FD\u4F1A\u88AB\u5B83\u7684\u7259\u9F7F\u6495\u6210\u788E\u7247\u3002",
  143: "\u62E5\u6709\u4E00\u4E2A\u7ED3\u5B9E\u7684\u80C3\uFF0C\u5373\u4F7F\u5403\u4E86\u53D1\u9709\u8150\u70C2\u7684\u4E1C\u897F\uFF0C\u4E5F\u5B8C\u5168\u4E0D\u4F1A\u5403\u574F\u809A\u5B50\u3002",
  144: "\u62E5\u6709\u80FD\u591F\u81EA\u7531\u64CD\u7EB5\u51B0\u7684\u80FD\u529B\u3002\u636E\u8BF4\u5B83\u6816\u606F\u5728\u6C38\u4E45\u51BB\u571F\u7684\u96EA\u5C71\u3002",
  145: "\u4F20\u8BF4\u7684\u9E1F\u5B9D\u53EF\u68A6\u3002\u636E\u8BF4\u53EA\u8981\u5B83\u4E00\u6469\u64E6\u7FC5\u8180\uFF0C\u5C31\u4F1A\u7ACB\u523B\u53D1\u751F\u843D\u96F7\u3002",
  146: "\u76F8\u4F20\u5B83\u4F1A\u7528\u71C3\u70E7\u7740\u7684\u7F8E\u4E3D\u7FC5\u8180\u7167\u4EAE\u5C71\u9053\uFF0C\u6551\u52A9\u5728\u6B64\u9047\u9669\u7684\u4EBA\u3002",
  147: "\u957F\u4E45\u4EE5\u6765\u88AB\u8BA4\u4E3A\u53EA\u5B58\u5728\u4E8E\u5E7B\u60F3\u4E4B\u4E2D\u3002\u989D\u5934\u5C0F\u5C0F\u7684\u7A81\u8D77\u662F\u6B63\u5728\u53D1\u80B2\u7684\u89D2\u3002",
  148: "\u628A\u529B\u91CF\u96C6\u4E2D\u5728\u5C3E\u5DF4\u7684\u73E0\u5B50\u4E0A\u64CD\u7EB5\u5929\u6C14\u3002\u6563\u53D1\u6C14\u573A\u7684\u6837\u5B50\u975E\u5E38\u795E\u79D8\u3002",
  149: "\u88AB\u79F0\u4E3A\u5927\u6D77\u7684\u5316\u8EAB\u3002\u5F88\u591A\u8239\u90FD\u4F1A\u628A\u5FEB\u9F99\u7684\u96D5\u50CF\u8BBE\u7F6E\u5728\u8239\u5934\u3002",
  150: "\u8D85\u68A6\u7684\u57FA\u56E0\u51E0\u4E4E\u548C\u68A6\u5E7B\u5B8C\u5168\u4E00\u6837\uFF0C\u4F46\u662F\u5927\u5C0F\u548C\u6027\u683C\u5374\u8FE5\u5F02\u5F97\u8BA9\u4EBA\u5403\u60CA\u3002",
  151: "\u7528\u663E\u5FAE\u955C\u53EF\u4EE5\u770B\u5230\u5B83\u8EAB\u4E0A\u6781\u77ED\u6781\u7EC6\u4E14\u5BC6\u96C6\u7684\u4F53\u6BDB\u3002",
  152: "\u83CA\u8349\u53F6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u53F6\u5B50\u5B9D\u53EF\u68A6\u3002",
  153: "\u6708\u6842\u53F6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u53F6\u5B50\u5B9D\u53EF\u68A6\u3002",
  154: "\u5927\u7AFA\u8475\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u82B3\u8349\u5B9D\u53EF\u68A6\u3002",
  155: "\u706B\u7403\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u706B\u9F20\u5B9D\u53EF\u68A6\u3002",
  156: "\u706B\u5CA9\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u706B\u5C71\u5B9D\u53EF\u68A6\u3002",
  157: "\u706B\u66B4\u517D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u706B\u5C71\u5B9D\u53EF\u68A6\u3002",
  158: "\u5C0F\u952F\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5927\u989A\u5B9D\u53EF\u68A6\u3002",
  159: "\u84DD\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5927\u989A\u5B9D\u53EF\u68A6\u3002",
  160: "\u5927\u529B\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5927\u989A\u5B9D\u53EF\u68A6\u3002",
  161: "\u5C3E\u7ACB\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u653E\u54E8\u5B9D\u53EF\u68A6\u3002",
  162: "\u5927\u5C3E\u7ACB\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u957F\u8EAF\u5E72\u5B9D\u53EF\u68A6\u3002",
  163: "\u603B\u662F\u5728\u56FA\u5B9A\u7684\u65F6\u95F4\u9E23\u53EB\uFF0C\u56E0\u6B64\u4E5F\u6709\u8BAD\u7EC3\u5BB6\u62FF\u5B83\u6765\u4EE3\u66FF\u949F\u8868\u5E26\u51FA\u95E8\u3002",
  164: "\u5F00\u59CB\u601D\u8003\u4E8B\u60C5\u65F6\uFF0C\u4F1A\u5C06\u8116\u5B50\u65CB\u8F6C\uFF11\uFF18\uFF10\u5EA6\uFF0C\u4EE5\u6B64\u63D0\u9AD8\u5927\u8111\u7684\u5DE5\u4F5C\u6548\u7387\u3002",
  165: "\u975E\u5E38\u80C6\u5C0F\u7684\u5B9D\u53EF\u68A6\u3002\u4F1A\u548C\u4F19\u4F34\u4E00\u8D77\u5F20\u5F00\u53CD\u5C04\u58C1\u6765\u4FDD\u62A4\u5DE2\u7A74\u3002",
  166: "\u5728\u591C\u7A7A\u4E2D\u98DE\u7FD4\u7684\u540C\u65F6\u4F1A\u629B\u6492\u95EA\u95EA\u53D1\u5149\u7684\u7C89\u672B\u3002\u636E\u8BF4\u7C89\u672B\u6CBE\u5230\u8EAB\u4E0A\u5C31\u4F1A\u6709\u597D\u4E8B\u53D1\u751F\u3002",
  167: "\u7259\u9F7F\u4E0A\u7684\u6BD2\u5E76\u4E0D\u5F3A\u70C8\uFF0C\u4F46\u7528\u6765\u524A\u5F31\u90A3\u4E9B\u6302\u5728\u7F51\u4E0A\u65E0\u6CD5\u52A8\u5F39\u7684\u730E\u7269\u662F\u7EF0\u7EF0\u6709\u4F59\u4E86\u3002",
  168: "\u4F1A\u901A\u8FC7\u5410\u4E1D\u6765\u6355\u6349\u730E\u7269\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u5C31\u4F1A\u79BB\u5F00\u5DE2\u7A74\u5E76\u79EF\u6781\u5730\u72E9\u730E\u3002",
  169: "\u53EF\u4EE5\u81EA\u7531\u5730\u63A7\u5236\uFF14\u6839\u7FC5\u8180\u632F\u7FC5\u800C\u98DE\u3002\u5373\u4F7F\u5728\u72ED\u7A84\u7684\u6D1E\u7A9F\u5185\u4E5F\u80FD\u4FDD\u6301\u901F\u5EA6\u98DE\u6765\u98DE\u53BB\u3002",
  170: "\u5728\u9ED1\u6697\u7684\u6D77\u5E95\uFF0C\u89E6\u624B\u4E0A\u4E0D\u65AD\u95EA\u70C1\u7740\u7684\u5149\u662F\u5B83\u4EEC\u552F\u4E00\u7684\u901A\u4FE1\u624B\u6BB5\u3002",
  171: "\u53D1\u51FA\u5F3A\u5149\u8499\u4F4F\u730E\u7269\u7684\u773C\u775B\u3002\u6293\u4F4F\u90A3\u4E00\u77AC\u95F4\u7684\u7A7A\u6863\uFF0C\u4F7F\u5176\u906D\u53D7\u7535\u7684\u653B\u51FB\u3002",
  172: "\u8138\u988A\u4E0A\u7684\u7535\u56CA\u8FD8\u5F88\u5C0F\uFF0C\u5982\u679C\u56CA\u91CC\u7684\u7535\u592A\u591A\u4E86\uFF0C\u5C31\u4F1A\u6F0F\u51FA\u6765\u7535\u5230\u81EA\u5DF1\u3002",
  173: "\u6709\u7740\u661F\u661F\u4E00\u6837\u7684\u8F6E\u5ED3\u3002\u7531\u4E8E\u90A3\u5916\u5F62\uFF0C\u4EBA\u4EEC\u76F8\u4FE1\u5B83\u662F\u4E58\u7740\u6D41\u661F\u800C\u6765\u7684\u3002",
  174: "\u7528\u67D4\u8F6F\u7684\u8EAB\u4F53\u5F39\u8DF3\u8457\u79FB\u52A8\u3002\u5F53\u5B83\u7684\u4F53\u6E29\u4E0A\u5347\u65F6\uFF0C\u8EAB\u4F53\u4F1A\u53D8\u6210\u6DF1\u7C89\u7EA2\u8272\u3002",
  175: "\u597D\u8FD0\u7684\u8C61\u5F81\u3002\u636E\u8BF4\u5728\u5B83\u7684\u58F3\u91CC\u88C5\u7740\u6EE1\u6EE1\u7684\u5E78\u798F\u3002",
  176: "\u4E0D\u5F85\u5728\u6E29\u67D4\u7684\u4EBA\u8EAB\u8FB9\u5C31\u4F1A\u53D8\u5F97\u6CA1\u6709\u7CBE\u795E\u3002\u4E0D\u6325\u52A8\u7FC5\u8180\u4E5F\u80FD\u6D6E\u5728\u7A7A\u4E2D\u3002",
  177: "\u7531\u4E8E\u7FBD\u7FFC\u672A\u4E30\uFF0C\u6240\u4EE5\u4F1A\u8DF3\u7740\u79FB\u52A8\u3002\u4E00\u76F4\u5728\u6CE8\u89C6\u7740\u4EC0\u4E48\u3002",
  178: "\u80FD\u591F\u770B\u7A7F\u8FC7\u53BB\u548C\u672A\u6765\u3002\u65E5\u590D\u4E00\u65E5\u6CE8\u89C6\u7740\u592A\u9633\u52A8\u5411\u7684\u5947\u5F02\u5B9D\u53EF\u68A6\u3002",
  179: "\u7ED2\u6BDB\u6469\u64E6\u4EA7\u751F\u7684\u7535\u529B\u4F1A\u88AB\u50A8\u5B58\u8D77\u6765\u3002\u5982\u679C\u89C9\u5F97\u53EF\u7231\u800C\u76F4\u63A5\u7528\u624B\u78B0\u5B83\u7684\u8BDD\uFF0C\u5C31\u4F1A\u88AB\u556A\u5730\u4E00\u4E0B\u7535\u5F97\u53C8\u9EBB\u53C8\u75DB\u3002",
  180: "\u80FD\u5C06\u7535\u529B\u50A8\u5B58\u5728\u677E\u8F6F\u7684\u6BDB\u53D1\u4E2D\u3002\u56E0\u4E3A\u50A8\u5B58\u4E86\u592A\u591A\u7535\u529B\uFF0C\u6240\u4EE5\u8EAB\u4E0A\u6709\u4E9B\u5730\u65B9\u5DF2\u7ECF\u53D8\u5F97\u5149\u79C3\u79C3\u7684\u4E86\u3002",
  181: "\u5C3E\u5DF4\u4F1A\u53D1\u51FA\u5F88\u5F3A\u7684\u4EAE\u5149\u3002\u4ECE\u4EE5\u524D\u8D77\uFF0C\u5B83\u5C31\u88AB\u8239\u5458\u4EEC\u5F53\u505A\u8DEF\u6807\u800C\u6DF1\u53D7\u91CD\u89C6\u3002",
  182: "\u6709\u65F6\u80FD\u770B\u5230\u7F8E\u4E3D\u82B1\u805A\u5728\u4E00\u8D77\u505A\u7740\u50CF\u662F\u8DF3\u821E\u4E00\u6837\u7684\u52A8\u4F5C\u3002\u636E\u8BF4\u8FD9\u662F\u547C\u5524\u592A\u9633\u7684\u4EEA\u5F0F\u3002",
  183: "\u4F53\u6BDB\u7684\u9632\u6C34\u6027\u80FD\u5F88\u597D\uFF0C\u5C31\u7B97\u662F\u4ECE\u51B0\u51B7\u7684\u6D77\u91CC\u4E0A\u5CB8\uFF0C\u8EAB\u4F53\u4E5F\u4F1A\u7ACB\u523B\u5E72\u6389\uFF0C\u4E00\u70B9\u90FD\u4E0D\u51B7\u3002",
  184: "\u4F1A\u5236\u4F5C\u586B\u6EE1\u7A7A\u6C14\u7684\u6CE1\u6CE1\u3002\u5F53\u9732\u529B\u4E3D\u5728\u6CB3\u91CC\u73A9\u7684\u65F6\u5019\uFF0C\u5B83\u5C31\u4F1A\u7528\u8FD9\u4E2A\u6CE1\u6CE1\u5305\u4F4F\u9732\u529B\u4E3D\u3002",
  185: "\u4E3A\u4E86\u4E0D\u88AB\u88AD\u51FB\u4F1A\u6A21\u4EFF\u6811\u7684\u6837\u5B50\u3002\u5F88\u8BA8\u538C\u6C34\uFF0C\u6240\u4EE5\u4E0B\u96E8\u540E\uFF0C\u4E0D\u77E5\u4EC0\u4E48\u65F6\u5019\u5C31\u4F1A\u6D88\u5931\u3002",
  186: "\u96C4\u6027\u7684\u53EB\u58F0\u66F4\u54CD\u4EAE\u3002\u53EB\u58F0\u4F4E\u6C89\u53EF\u6015\u7684\u868A\u9999\u86D9\u7687\u66F4\u80FD\u53D7\u5230\u96CC\u6027\u7684\u6B22\u8FCE\u3002",
  187: "\u6BFD\u5B50\u8349\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u68C9\u8349\u5B9D\u53EF\u68A6\u3002",
  188: "\u6BFD\u5B50\u82B1\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u68C9\u8349\u5B9D\u53EF\u68A6\u3002",
  189: "\u6BFD\u5B50\u68C9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u68C9\u8349\u5B9D\u53EF\u68A6\u3002",
  190: "\u4F1A\u4ECE\u6811\u4E0A\u5BFB\u627E\u730E\u7269\u3002\u53D1\u73B0\u559C\u98DF\u7684\u751C\u7AF9\u7AF9\u540E\uFF0C\u5C31\u4F1A\u5174\u594B\u5730\u98DE\u6251\u8FC7\u53BB\u3002",
  191: "\u5411\u65E5\u79CD\u5B50\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u79CD\u5B50\u5B9D\u53EF\u68A6\u3002",
  192: "\u5411\u65E5\u82B1\u602A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u592A\u9633\u5B9D\u53EF\u68A6\u3002",
  193: "\u873B\u873B\u8713\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u8584\u7FFC\u5B9D\u53EF\u68A6\u3002",
  194: "\u4E3A\u4E86\u5728\u5730\u9762\u4E0A\u884C\u8D70\u65F6\u4E0D\u8BA9\u76AE\u80A4\u5E72\u71E5\uFF0C\u4F1A\u7528\u6709\u6BD2\u7684\u7C98\u819C\u8986\u76D6\u8EAB\u4F53\u3002",
  195: "\u8EAB\u4F53\u603B\u662F\u6ED1\u6E9C\u6E9C\u7684\u3002\u867D\u7136\u6E38\u6CF3\u65F6\u5934\u603B\u4F1A\u649E\u5230\u6CB3\u5E95\uFF0C\u4F46\u5B83\u81EA\u5DF1\u6BEB\u4E0D\u5728\u610F\u3002",
  196: "\u4ECE\u989D\u5934\u7684\u73E0\u5B50\u653E\u5C04\u51FA\u7CBE\u795E\u529B\u91CF\u8FDB\u884C\u6218\u6597\u3002\u5F53\u529B\u91CF\u7528\u5C3D\u65F6\uFF0C\u73E0\u5B50\u7684\u989C\u8272\u4E5F\u4F1A\u892A\u53BB\u3002",
  197: "\u5728\u6EE1\u6708\u4E4B\u591C\u6216\u662F\u5174\u594B\u7684\u65F6\u5019\uFF0C\u5B83\u8EAB\u4E0A\u5708\u5708\u4E00\u6837\u7684\u82B1\u7EB9\u5C31\u4F1A\u53D1\u51FA\u91D1\u9EC4\u8272\u7684\u5149\u3002",
  198: "\u4F1A\u4E3A\u8001\u5927\u53BB\u5BFB\u627E\u95EA\u95EA\u53D1\u5149\u7684\u4E1C\u897F\u3002\u636E\u8BF4\u5B83\u5F88\u4E0D\u5409\u5229\uFF0C\u538C\u6076\u5B83\u7684\u4EBA\u4E5F\u5F88\u591A\u3002",
  199: "\u867D\u7136\u65E0\u8BBA\u5411\u5446\u5446\u738B\u63D0\u51FA\u4EC0\u4E48\u96BE\u9898\u5B83\u90FD\u4F1A\u5E2E\u5FD9\u89E3\u51B3\uFF0C\u4F46\u662F\u8C01\u90FD\u65E0\u6CD5\u7406\u89E3\u5B83\u7684\u8BED\u8A00\u3002",
  200: "\u4F1A\u901A\u8FC7\u6A21\u4EFF\u4EBA\u54ED\u53EB\u7684\u58F0\u97F3\u6765\u5413\u552C\u5927\u5BB6\u5E76\u4EE5\u6B64\u4E3A\u4E50\u3002\u4E0D\u64C5\u957F\u5BF9\u4ED8\u80C6\u5927\u7684\u5BF9\u624B\u3002",
  201: "\u672A\u77E5\u56FE\u817E\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u8C61\u5F81\u5B9D\u53EF\u68A6\u3002",
  202: "\u4E3A\u4E86\u9690\u85CF\u6F06\u9ED1\u7684\u5C3E\u5DF4\u800C\u6084\u6084\u5730\u751F\u6D3B\u5728\u9ED1\u6697\u4E4B\u4E2D\u3002\u4E0D\u4F1A\u4E3B\u52A8\u53D1\u8D77\u653B\u51FB\u3002",
  203: "\u9E92\u9E9F\u5947\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u957F\u9888\u5B9D\u53EF\u68A6\u3002",
  204: "\u4F1A\u7528\u553E\u6DB2\u5C06\u6811\u76AE\u7C98\u5728\u81EA\u5DF1\u8EAB\u4E0A\uFF0C\u4ECE\u800C\u8BA9\u81EA\u5DF1\u53D8\u5F97\u53C8\u539A\u53C8\u5927\u3002\u4E0A\u4E86\u5E74\u7EAA\u7684\u699B\u679C\u7403\u662F\u65E0\u6BD4\u5DE8\u5927\u7684\u3002",
  205: "\u4EC5\u5728\u541E\u4E0B\u730E\u7269\u7684\u77AC\u95F4\uFF0C\u58F3\u91CC\u9762\u7684\u8EAB\u4F53\u624D\u4F1A\u51FA\u73B0\uFF0C\u4F46\u81F3\u4ECA\u4ECD\u672A\u6709\u4EBA\u6216\u5B9D\u53EF\u68A6\u89C1\u8FC7\u5176\u771F\u9762\u76EE\u3002",
  206: "\u6816\u606F\u5728\u50CF\u8FF7\u5BAB\u4E00\u6837\u7684\u5DE2\u7A74\u91CC\u3002\u80FD\u901A\u8FC7\u571F\u58E4\u7684\u6C14\u5473\u6765\u5224\u65AD\u81EA\u5DF1\u7684\u4F4D\u7F6E\uFF0C\u6240\u4EE5\u7EDD\u5BF9\u4E0D\u4F1A\u8FF7\u8DEF\u3002",
  207: "\u5929\u874E\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u98DE\u874E\u5B9D\u53EF\u68A6\u3002",
  208: "\u4EBA\u4EEC\u8BA4\u4E3A\u5B83\u7684\u8EAB\u4F53\u662F\u56E0\u4E3A\u5806\u79EF\u4E86\u5F88\u591A\u548C\u6CE5\u571F\u4E00\u8D77\u541E\u4E0B\u7684\u94C1\u5143\u7D20\uFF0C\u624D\u4F1A\u53D1\u751F\u53D8\u5316\u7684\u3002",
  209: "\u5B83\u548C\u770B\u4E0A\u53BB\u4E0D\u540C\uFF0C\u5176\u5B9E\u5F88\u80C6\u5C0F\u3002\u6240\u4EE5\u5982\u679C\u628A\u5B83\u548C\u5C0F\u72D7\u5B9D\u53EF\u68A6\u653E\u5728\u4E00\u8D77\uFF0C\u5B83\u5C31\u6709\u53EF\u80FD\u4F1A\u53D7\u5230\u6B3A\u8D1F\u3002",
  210: "\u867D\u7136\u6DF1\u53D7\u5E74\u8F7B\u5973\u6027\u7684\u6B22\u8FCE\uFF0C\u4F46\u5B83\u80C6\u5C0F\u6015\u4E8B\uFF0C\u5185\u5FC3\u67D4\u5F31\uFF0C\u6240\u4EE5\u65E0\u6CD5\u6210\u4E3A\u4E00\u6761\u770B\u95E8\u72AC\u3002",
  211: "\u5168\u8EAB\u4E0A\u4E0B\u7684\u5C0F\u9488\u90FD\u662F\u7531\u9CDE\u7247\u53D8\u5316\u800C\u6765\u7684\u3002\u5982\u679C\u88AB\u523A\u4E2D\u7684\u8BDD\uFF0C\u5C31\u4F1A\u56E0\u4E2D\u6BD2\u800C\u660F\u8FF7\u3002",
  212: "\u867D\u7136\u8EAB\u4F53\u7EA4\u7EC6\uFF0C\u5374\u6709\u7740\u60CA\u4EBA\u7684\u653B\u51FB\u529B\u3002\u8EAB\u4F53\u7684\u808C\u8089\u4E5F\u662F\u7531\u91D1\u5C5E\u6784\u6210\u7684\u3002",
  213: "\u50A8\u5B58\u5728\u58F6\u5F62\u7532\u58F3\u91CC\u7684\u6811\u679C\u4F1A\u5728\u4E0D\u77E5\u4E0D\u89C9\u95F4\u53D8\u6210\u9ECF\u7CCA\u7CCA\u7684\u679C\u6C41\u3002",
  214: "\u80FD\u8F7B\u8F7B\u677E\u677E\u5730\u4E3E\u8D77\u6BD4\u81EA\u5DF1\u4F53\u91CD\u8FD8\u91CD\uFF11\uFF10\uFF10\u500D\u7684\u4E1C\u897F\uFF0C\u662F\u4EE5\u4E00\u8EAB\u602A\u529B\u4E3A\u50B2\u7684\u5B9D\u53EF\u68A6\u3002",
  215: "\u72E1\u9EE0\u51F6\u6076\u7684\u6027\u683C\u3002\u8D81\u7740\u53CC\u4EB2\u4E0D\u5728\u5C31\u4FB5\u5165\u5DE2\u7A74\uFF0C\u5C06\u86CB\u76D7\u51FA\u3002",
  216: "\u718A\u5B9D\u5B9D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5C0F\u718A\u5B9D\u53EF\u68A6\u3002",
  217: "\u5708\u5708\u718A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u51AC\u7720\u5B9D\u53EF\u68A6\u3002",
  218: "\u7194\u5CA9\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u7194\u5CA9\u5B9D\u53EF\u68A6\u3002",
  219: "\u7194\u5CA9\u8717\u725B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u7194\u5CA9\u5B9D\u53EF\u68A6\u3002",
  220: "\u55C5\u5230\u8BF1\u4EBA\u7684\u9999\u5473\u65F6\uFF0C\u4FBF\u4F1A\u4E0D\u987E\u4E00\u5207\u5730\u671D\u7740\u6C14\u5473\u7684\u65B9\u5411\u98DE\u5954\u8FC7\u53BB\u3002",
  221: "\u867D\u7136\uFF14\u53EA\u811A\u5F88\u77ED\uFF0C\u4F46\u56E0\u4E3A\u8E44\u5B50\u5F88\u5BBD\u5F88\u7C97\u7CD9\uFF0C\u6240\u4EE5\u5C31\u7B97\u5728\u96EA\u5730\u4E0A\u884C\u8D70\u4E5F\u4E0D\u4F1A\u6253\u6ED1\u3002",
  222: "\u5728\u6E29\u6696\u7684\u5927\u6D77\u91CC\u751F\u6D3B\u3002\u4E5F\u66FE\u7ECF\u5927\u91CF\u6816\u606F\u4E8E\u4E0A\u53E4\u65F6\u671F\u7684\u4F3D\u52D2\u5C14\u8FD1\u6D77\u3002",
  223: "\u4F1A\u7528\u53D8\u6210\u5438\u76D8\u72B6\u7684\u80CC\u9CCD\u5438\u9644\u5728\u5DE8\u7FC5\u98DE\u9C7C\u8EAB\u4E0A\uFF0C\u8BA9\u5B83\u5206\u4E00\u70B9\u5403\u5269\u7684\u4E1C\u897F\u7ED9\u81EA\u5DF1\u5403\u3002",
  224: "\u6709\u7740\u7ED3\u5B9E\u7684\u575A\u786C\u8111\u888B\u3002\u4F1A\u7528\u5E26\u5438\u76D8\u7684\u811A\u7F20\u4F4F\u5BF9\u624B\uFF0C\u7136\u540E\u518D\u4E00\u4E2A\u52B2\u5730\u7528\u5934\u731B\u649E\u3002",
  225: "\u56E0\u4E3A\u6709\u8DDF\u4EBA\u7C7B\u53CA\u5B9D\u53EF\u68A6\u5206\u4EAB\u81EA\u5DF1\u98DF\u7269\u7684\u4E60\u6027\uFF0C\u6240\u4EE5\u4E00\u76F4\u90FD\u5728\u5230\u5904\u5BFB\u627E\u98DF\u7269\u3002",
  226: "\u60A0\u7136\u5730\u7545\u6E38\u5728\u5927\u6D77\u4E2D\u3002\u5C31\u7B97\u6709\u89CA\u89CE\u98DF\u7269\u6B8B\u6E23\u7684\u94C1\u70AE\u9C7C\u5438\u9644\u5728\u81EA\u5DF1\u8EAB\u4E0A\u4E5F\u6BEB\u4E0D\u5728\u610F\u3002",
  227: "\u9510\u5229\u7684\u7FBD\u6BDB\u6BD4\u5251\u8FD8\u8981\u950B\u5229\u3002\u4E0E\u94A2\u94E0\u9E26\u4E3A\u9886\u5730\u5C55\u5F00\u6FC0\u70C8\u7684\u4E89\u6597\u3002",
  228: "\u4F1A\u5728\u5929\u4EAE\u4E4B\u524D\u53CD\u590D\u53D1\u51FA\u6050\u6016\u7684\u957F\u568E\uFF0C\u5E76\u4EE5\u6B64\u6765\u5F70\u663E\u81EA\u5DF1\u7FA4\u4F53\u7684\u5B58\u5728\u3002",
  229: "\u6050\u6016\u7684\u957F\u568E\u662F\u5176\u7279\u5F81\u3002\u8FC7\u53BB\u4EBA\u4EEC\u66FE\u8BA4\u4E3A\u5B83\u662F\u6765\u81EA\u5730\u72F1\u7684\u4F7F\u8005\u800C\u5BF9\u5176\u5FC3\u5B58\u754F\u60E7\u3002",
  230: "\u8EAB\u4E0A\u6389\u4E0B\u7684\u9CDE\u7247\u95EA\u8000\u7740\u9AD8\u96C5\u800C\u6709\u6DF1\u5EA6\u7684\u5149\u6CFD\uFF0C\u751A\u81F3\u4F1A\u88AB\u62FF\u53BB\u8FDB\u732E\u7ED9\u738B\u65CF\u3002",
  231: "\u5C0F\u5C0F\u8C61\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u957F\u9F3B\u5B9D\u53EF\u68A6\u3002",
  232: "\u987F\u7532\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u94E0\u7532\u5B9D\u53EF\u68A6\u3002",
  233: "\u5728\u88C5\u8F7D\u4E86\uFF21\uFF29\u529F\u80FD\u540E\uFF0C\u591A\u8FB9\u517D\uFF12\u578B\u4FBF\u5F00\u59CB\u7528\u53EA\u6709\u5F7C\u6B64\u80FD\u61C2\u7684\u795E\u79D8\u8BED\u8A00\u4E92\u76F8\u4EA4\u6D41\u4E86\u3002",
  234: "\u60CA\u89D2\u9E7F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5927\u89D2\u5B9D\u53EF\u68A6\u3002",
  235: "\u4F1A\u7528\u5C3E\u5DF4\u524D\u7AEF\u6E17\u51FA\u7684\u4F53\u6DB2\u753B\u4E0B\u6807\u8BB0\u3002\u5BF9\u4E8E\u6709\u4E9B\u6807\u8BB0\uFF0C\u7231\u597D\u8005\u4F1A\u4EE5\u9AD8\u4EF7\u4E70\u5356\u3002",
  236: "\u4F53\u578B\u504F\u5C0F\u5374\u4E0D\u53EF\u8F7B\u89C6\uFF0C\u56E0\u4E3A\u5B83\u53EA\u8981\u53D1\u73B0\u5408\u9002\u7684\u5BF9\u624B\u4FBF\u4F1A\u9A6C\u4E0A\u6251\u4E0A\u53BB\u5927\u6253\u51FA\u624B\u3002",
  237: "\u4F1A\u901A\u8FC7\u5012\u7ACB\u6765\u6270\u4E71\u5BF9\u65B9\u7684\u8282\u594F\uFF0C\u7136\u540E\u8D81\u9699\u65BD\u5C55\u534E\u4E3D\u7684\u8E22\u51FB\u3002",
  238: "\u597D\u5947\u5FC3\u65FA\u76DB\u7684\u5B9D\u53EF\u68A6\u3002\u4E0D\u7BA1\u662F\u4EC0\u4E48\u90FD\u4F1A\u8BD5\u7740\u7528\u5634\u5507\u53BB\u89E6\u78B0\uFF0C\u786E\u8BA4\u662F\u5426\u559C\u6B22\u3002",
  239: "\u50A8\u5B58\u7535\u529B\u7684\u672C\u9886\u8FD8\u4E0D\u5230\u5BB6\u3002\u4E3A\u4E86\u5438\u53D6\u7535\u529B\uFF0C\u4F1A\u5077\u5077\u6F5C\u5165\u6C11\u5B85\u5BFB\u627E\u63D2\u5EA7\u3002",
  240: "\u6816\u606F\u5728\u706B\u5C71\u5730\u5E26\u3002\u4F1A\u6D78\u6CE1\u5728\u5CA9\u6D46\u4E2D\uFF0C\u7597\u6108\u4E00\u6574\u5929\u7684\u75B2\u52B3\u3002",
  241: "\u80FD\u6324\u51FA\u8425\u517B\u5341\u8DB3\u7684\u9C9C\u5976\uFF0C\u56E0\u6B64\u4ECE\u5F88\u4E45\u4EE5\u524D\u5F00\u59CB\u5C31\u4E00\u76F4\u652F\u6301\u7740\u4EBA\u7C7B\u548C\u5B9D\u53EF\u68A6\u7684\u751F\u6D3B\u3002",
  242: "\u4F1A\u751F\u4E0B\u88C5\u6EE1\u5E78\u798F\u7684\u5947\u5999\u4E4B\u86CB\u3002\u636E\u8BF4\uFF0C\u5403\u4E0B\u5B83\u7684\u86CB\u7684\u4EBA\uFF0C\u80FD\u591F\u5BF9\u6240\u6709\u4EBA\u90FD\u6E29\u67D4\u76F8\u5F85\u3002",
  243: "\u96F7\u516C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u5929\u96F7\u5B9D\u53EF\u68A6\u3002",
  244: "\u708E\u5E1D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u706B\u5C71\u5B9D\u53EF\u68A6\u3002",
  245: "\u6C34\u541B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u6781\u5149\u5B9D\u53EF\u68A6\u3002",
  246: "\u4EE5\u5403\u571F\u4E3A\u751F\u3002\u5403\u6389\u4E00\u5EA7\u5927\u5C71\u540E\uFF0C\u5C31\u4F1A\u4E3A\u4E86\u6210\u957F\u800C\u5F00\u59CB\u6C89\u7761\u3002",
  247: "\u867D\u7136\u662F\u86F9\u5374\u4E0D\u4F1A\u5446\u7740\u4E0D\u52A8\u3002\u5728\u575A\u786C\u7684\u7532\u58F3\u4E4B\u4E0B\u5DF2\u7ECF\u957F\u51FA\u4E86\u624B\u811A\u3002",
  248: "\u5F53\u5B83\u5E26\u7740\u5DE8\u5927\u8F70\u9E23\u58F0\u8FC8\u5F00\u811A\u6B65\uFF0C\u5C31\u8FDE\u5927\u5C71\u90FD\u4F1A\u4E3A\u4E4B\u5D29\u88C2\uFF0C\u5468\u56F4\u7684\u5730\u5F62\u4E5F\u4F1A\u56E0\u6B64\u6539\u53D8\u3002",
  249: "\u6D1B\u5947\u4E9A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u6F5C\u6C34\u5B9D\u53EF\u68A6\u3002",
  250: "\u51E4\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E8C\u4E16\u4EE3\u7684\u8679\u8272\u5B9D\u53EF\u68A6\u3002",
  251: "\u4ECE\u672A\u6765\u7A7F\u8D8A\u65F6\u5149\u800C\u6765\u3002\u80FD\u591F\u6CBB\u6108\u4F24\u75DB\uFF0C\u4E5F\u4F1A\u628A\u81EA\u5DF1\u7684\u529B\u91CF\u5206\u7ED9\u8349\u6728\u3002",
  252: "\u6728\u5B88\u5BAB\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6797\u8725\u5B9D\u53EF\u68A6\u3002",
  253: "\u68EE\u6797\u8725\u8734\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6797\u8725\u5B9D\u53EF\u68A6\u3002",
  254: "\u8725\u8734\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5BC6\u6797\u5B9D\u53EF\u68A6\u3002",
  255: "\u706B\u7A1A\u9E21\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u96CF\u9E21\u5B9D\u53EF\u68A6\u3002",
  256: "\u529B\u58EE\u9E21\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5E7C\u9E21\u5B9D\u53EF\u68A6\u3002",
  257: "\u706B\u7130\u9E21\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u731B\u706B\u5B9D\u53EF\u68A6\u3002",
  258: "\u6C34\u8DC3\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6CBC\u9C7C\u5B9D\u53EF\u68A6\u3002",
  259: "\u6CBC\u8DC3\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6CBC\u9C7C\u5B9D\u53EF\u68A6\u3002",
  260: "\u5DE8\u6CBC\u602A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6CBC\u9C7C\u5B9D\u53EF\u68A6\u3002",
  261: "\u571F\u72FC\u72AC\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u7D27\u54AC\u5B9D\u53EF\u68A6\u3002",
  262: "\u5927\u72FC\u72AC\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u7D27\u54AC\u5B9D\u53EF\u68A6\u3002",
  263: "\u4F3D\u52D2\u5C14\u7684\u86C7\u7EB9\u718A\u9002\u5E94\u4E86\u5176\u4ED6\u5730\u533A\u73AF\u5883\u540E\u7684\u6837\u5B50\u3002\u5341\u5206\u64C5\u957F\u627E\u4E1C\u897F\u3002",
  264: "\u7528\u81EA\u5DF1\u8D85\u7FA4\u7684\u7206\u53D1\u529B\u548C\u9510\u5229\u7684\u722A\u5B50\u6765\u5236\u670D\u730E\u7269\u3002\u4E0D\u64C5\u957F\u5728\u5F2F\u66F2\u7684\u9053\u8DEF\u4E0A\u5954\u8DD1\u3002",
  265: "\u523A\u5C3E\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u866B\u5B9D\u5B9D\u5B9D\u53EF\u68A6\u3002",
  266: "\u7532\u58F3\u8327\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u86F9\u5B9D\u53EF\u68A6\u3002",
  267: "\u72E9\u730E\u51E4\u8776\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8774\u8776\u5B9D\u53EF\u68A6\u3002",
  268: "\u76FE\u7532\u8327\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u86F9\u5B9D\u53EF\u68A6\u3002",
  269: "\u6BD2\u7C89\u86FE\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6BD2\u86FE\u5B9D\u53EF\u68A6\u3002",
  270: "\u56E0\u4E3A\u53F6\u5B50\u957F\u5F97\u592A\u5927\u592A\u91CD\uFF0C\u6240\u4EE5\u624D\u4F1A\u6539\u53D8\u4E60\u6027\uFF0C\u6F02\u6D6E\u5728\u6C34\u9762\u4E0A\u751F\u6D3B\u3002",
  271: "\u4F4F\u5728\u65E5\u7167\u826F\u597D\u7684\u6C34\u8FB9\u3002\u767D\u5929\u5728\u6C34\u8349\u505A\u7684\u5E8A\u4E0A\u7761\u89C9\uFF0C\u592A\u9633\u4E0B\u5C71\u540E\u5C31\u4F1A\u51FA\u6765\u6D3B\u52A8\u3002",
  272: "\u4E50\u5929\u6CB3\u7AE5\u4F1A\u8DDF\u7740\u6B22\u5FEB\u7684\u97F3\u4E50\u6447\u6446\u8EAB\u4F53\uFF0C\u4ECE\u800C\u589E\u5F3A\u81EA\u5DF1\u7684\u529B\u91CF\u3002",
  273: "\u4F1A\u5C06\u5934\u9876\u7C98\u5728\u6811\u679D\u4E0A\u60AC\u6302\u7740\u3002\u4E5F\u6709\u88AB\u5927\u98CE\u5439\u843D\u7684\u65F6\u5019\u3002",
  274: "\u957F\u9F3B\u53F6\u5C45\u4F4F\u5728\u5927\u6811\u4E0A\u7684\u6D1E\u7A74\u91CC\uFF0C\u5B83\u5439\u594F\u51FA\u7684\u8349\u7B1B\u58F0\u4F1A\u8BA9\u542C\u5230\u7684\u4EBA\u611F\u5230\u4E0D\u5B89\u3002",
  275: "\u5728\u68EE\u6797\u6DF1\u5904\u9759\u9759\u5730\u751F\u6D3B\u3002\u636E\u8BF4\u5F53\u5B83\u6247\u52A8\u5927\u5927\u7684\u56E2\u6247\uFF0C\u5C31\u4F1A\u522E\u8D77\u51AC\u65E5\u5BD2\u98CE\u3002",
  276: "\u50B2\u9AA8\u71D5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5E7C\u71D5\u5B9D\u53EF\u68A6\u3002",
  277: "\u5927\u738B\u71D5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u71D5\u5B50\u5B9D\u53EF\u68A6\u3002",
  278: "\u5229\u7528\u6C14\u6D41\uFF0C\u4E0D\u62CD\u6253\u7FC5\u8180\u5C31\u80FD\u98DE\u4E0A\u5929\u7A7A\u3002\u4F1A\u5728\u6D77\u8FB9\u7684\u5CA9\u58C1\u4E0A\u7B51\u5DE2\u3002",
  279: "\u4F1A\u8D34\u7740\u6D77\u9762\u98DE\u884C\uFF0C\u7528\u5927\u5927\u7684\u9E1F\u5634\u8FDE\u7740\u6D77\u6C34\u4E00\u8D77\u628A\u98DF\u7269\u635E\u8D77\u6765\u5E26\u8D70\u3002",
  280: "\u7528\u7EA2\u8272\u7684\u89D2\u6355\u6349\u5230\u4EBA\u548C\u5B9D\u53EF\u68A6\u7684\u6E29\u60C5\u540E\uFF0C\u5168\u8EAB\u4E5F\u4F1A\u7A0D\u7A0D\u53D8\u6696\u8D77\u6765\u3002",
  281: "\u53EF\u4EE5\u901A\u8FC7\u64CD\u7EB5\u7CBE\u795E\u529B\u91CF\u626D\u66F2\u5468\u56F4\u7684\u7A7A\u95F4\u6765\u770B\u6E05\u672A\u6765\u3002",
  282: "\u5982\u679C\u662F\u4E3A\u4E86\u4FDD\u62A4\u8BAD\u7EC3\u5BB6\uFF0C\u5B83\u5C31\u4F1A\u7528\u5C3D\u81EA\u5DF1\u7684\u7CBE\u795E\u529B\u91CF\u5236\u9020\u51FA\u5C0F\u578B\u9ED1\u6D1E\u3002",
  283: "\u6816\u606F\u5728\u6C34\u8349\u4E1B\u751F\u7684\u6C60\u5858\u6216\u6CBC\u6CFD\u91CC\u3002\u4F1A\u7ECF\u5E38\u548C\u6816\u606F\u5730\u4EE5\u53CA\u98DF\u7269\u90FD\u4E0E\u81EA\u5DF1\u76F8\u8FD1\u7684\u6EF4\u86DB\u4E89\u6597\u3002",
  284: "\u50CF\u8584\u8584\u7684\u7FC5\u8180\u4E00\u6837\u7684\u89E6\u89D2\u5F88\u5BB9\u6613\u5438\u6536\u6E7F\u6C14\u3002\u96E8\u5929\u4F1A\u9759\u9759\u5730\u5F85\u5728\u6811\u6D1E\u7B49\u5730\u65B9\u5EA6\u8FC7\u3002",
  285: "\u8611\u8611\u83C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8611\u83C7\u5B9D\u53EF\u68A6\u3002",
  286: "\u6597\u7B20\u83C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8611\u83C7\u5B9D\u53EF\u68A6\u3002",
  287: "\u61D2\u4EBA\u736D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u61D2\u4EBA\u5B9D\u53EF\u68A6\u3002",
  288: "\u8FC7\u52A8\u733F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u66B4\u733F\u5B9D\u53EF\u68A6\u3002",
  289: "\u8BF7\u5047\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6015\u9EBB\u70E6\u5B9D\u53EF\u68A6\u3002",
  290: "\u6709\u65F6\u80FD\u5728\u571F\u91CC\u751F\u6D3B\uFF11\uFF10\u5E74\u4EE5\u4E0A\u3002\u4F1A\u4ECE\u6811\u6728\u7684\u6839\u90E8\u90A3\u91CC\u5438\u53D6\u8425\u517B\u3002",
  291: "\u884C\u52A8\u5341\u5206\u8FC5\u901F\u7684\u5B9D\u53EF\u68A6\u3002\u8BF4\u5B83\u65E0\u8BBA\u4EC0\u4E48\u653B\u51FB\u90FD\u80FD\u907F\u5F00\u4E5F\u4E0D\u5938\u5F20\u3002\u975E\u5E38\u559C\u6B22\u7518\u751C\u7684\u6811\u6DB2\u3002",
  292: "\u4E0D\u62CD\u52A8\u7FC5\u8180\u4E5F\u80FD\u56DB\u5904\u98DE\u884C\u3002\u8EAB\u4F53\u91CC\u9762\u7A7A\u7A7A\u7684\uFF0C\u662F\u4E00\u79CD\u4E0D\u547C\u5438\u7684\u5947\u5999\u5B9D\u53EF\u68A6\u3002",
  293: "\u4E00\u65E6\u5F00\u59CB\u558A\u53EB\uFF0C\u5C31\u4F1A\u88AB\u81EA\u5DF1\u7684\u58F0\u97F3\u60CA\u5413\u5230\uFF0C\u7136\u540E\u4EE5\u66F4\u5927\u7684\u58F0\u97F3\u5927\u543C\u5927\u53EB\u8D77\u6765\u3002\u53EB\u7D2F\u4E86\u4EE5\u540E\u5C31\u4F1A\u7761\u7740\uFF0C",
  294: "\u5B83\u53D1\u51FA\u7684\u5927\u53EB\u58F0\u4E0D\u4EC5\u4F1A\u523A\u6FC0\u542C\u89C9\uFF0C\u8FD8\u4F1A\u538B\u7F29\u7A7A\u6C14\u9020\u6210\u51B2\u51FB\u6CE2\u5C06\u654C\u4EBA\u5439\u98DE\u7ED9\u4E88\u4F24\u5BB3\u3002",
  295: "\u5B83\u4E0D\u4EC5\u4EC5\u4F1A\u5927\u558A\u5927\u53EB\u3002\u4E3A\u4E86\u548C\u4F19\u4F34\u76F8\u4E92\u4F20\u60C5\u8FBE\u610F\uFF0C\u5B83\u4F1A\u4ECE\u8EAB\u4F53\u7684\u6D1E\u91CC\u53D1\u51FA\u5404\u79CD\u5404\u6837\u7684\u97F3\u8272\u3002",
  296: "\u636E\u8BF4\u4E3A\u4E86\u57F9\u80B2\u5F3A\u5927\u7684\u5E55\u4E0B\u529B\u58EB\uFF0C\u5B58\u5728\u7740\u4E00\u79CD\u8BAD\u7EC3\u5BB6\u4EEC\u6309\u4F20\u7EDF\u624B\u6CD5\u5236\u4F5C\u7684\u706B\u9505\u6599\u7406\u3002",
  297: "\u4F53\u578B\u7C97\u58EE\u7684\u94C1\u638C\u529B\u58EB\u672A\u5FC5\u5F3A\u5927\u3002\u5373\u4FBF\u8EAB\u578B\u77EE\u5C0F\uFF0C\u4E5F\u6709\u8EAB\u8F7B\u5982\u71D5\uFF0C\u64C5\u957F\u5DE7\u529B\u7684\u94C1\u638C\u529B\u58EB\u3002",
  298: "\u867D\u7136\u662F\u79CD\u6027\u60C5\u6E29\u987A\u7684\u5B9D\u53EF\u68A6\uFF0C\u4F46\u751F\u8D77\u6C14\u6765\uFF0C\u4FBF\u4F1A\u55D6\u55D6\u5730\u6325\u821E\u8D77\u5C3E\u5DF4\u4E0A\u7684\u5927\u7403\u6765\u731B\u70C8\u51FB\u6253\u5BF9\u624B\u3002",
  299: "\u5B83\u4F1A\u4E00\u52A8\u4E0D\u52A8\u5730\u7528\u5F3A\u529B\u7684\u78C1\u529B\u5C06\u730E\u7269\u5438\u8FC7\u6765\u72E9\u730E\u3002\u4F46\u6709\u65F6\u4E5F\u4F1A\u5438\u5230\u5929\u654C\u3002",
  300: "\u5411\u5C3E\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5C0F\u732B\u5B9D\u53EF\u68A6\u3002",
  301: "\u4F18\u96C5\u732B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6E05\u9AD8\u5B9D\u53EF\u68A6\u3002",
  302: "\u4F1A\u53BB\u5403\u5B9D\u77F3\u7684\u7ED3\u6676\u3002\u53CC\u773C\u5728\u6F06\u9ED1\u4E00\u7247\u7684\u5730\u65B9\u4F1A\u53D1\u51FA\u5B9D\u77F3\u7684\u5149\u8292\u3002",
  303: "\u5927\u5634\u5A03\u80FD\u7528\u81EA\u5DF1\u90A3\u7531\u94A2\u89D2\u53D8\u5316\u800C\u6210\u7684\u5DE8\u5927\u989A\u90E8\u5C06\u5BF9\u624B\u4E00\u53E3\u7D27\u7D27\u54AC\u4F4F\u3002",
  304: "\u8FDB\u5316\u7684\u65F6\u5019\uFF0C\u94A2\u94C1\u76D4\u7532\u4F1A\u5168\u90E8\u8131\u843D\u3002\u4EBA\u4EEC\u66FE\u7ECF\u5C06\u5176\u6361\u6765\u6D3B\u7528\u4E8E\u751F\u6D3B\u3002",
  305: "\u4F1A\u7528\u94A2\u94C1\u4E4B\u8EAF\u4E92\u76F8\u649E\u51FB\u6765\u4E89\u593A\u5730\u76D8\u3002\u4ED4\u7EC6\u770B\u4F1A\u53D1\u73B0\u94A2\u94C1\u76D4\u7532\u4E0A\u6709\u4F24\u75D5\u548C\u51F9\u9677\u3002",
  306: "\u5F88\u4E45\u4EE5\u524D\uFF0C\u6709\u4F4D\u56FD\u738B\u7531\u4E8E\u5E0C\u671B\u50CF\u6CE2\u58EB\u53EF\u591A\u62C9\u4E00\u6837\u5F3A\u5927\u800C\u6234\u4E0A\u4E86\u6A21\u4EFF\u5B83\u7684\u5934\u90E8\u5236\u6210\u7684\u5934\u76D4\u3002",
  307: "\u739B\u6C99\u90A3\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u51A5\u60F3\u5B9D\u53EF\u68A6\u3002",
  308: "\u6070\u96F7\u59C6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u51A5\u60F3\u5B9D\u53EF\u68A6\u3002",
  309: "\u4F1A\u5728\u4F53\u6BDB\u4E2D\u50A8\u5B58\u9759\u7535\u3002\u5728\u7A7A\u6C14\u5E72\u71E5\u7684\u5B63\u8282\u4F1A\u4ECE\u5168\u8EAB\u6563\u53D1\u51FA\u706B\u82B1\u3002",
  310: "\u6781\u5C11\u51FA\u73B0\u5728\u4EBA\u524D\u3002\u636E\u8BF4\u5B83\u7684\u4F4F\u6240\u5C31\u5728\u96F7\u7535\u843D\u4E0B\u7684\u5730\u65B9\u3002",
  311: "\u6B63\u7535\u62CD\u62CD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u52A0\u6CB9\u5B9D\u53EF\u68A6\u3002",
  312: "\u8D1F\u7535\u62CD\u62CD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u52A0\u6CB9\u5B9D\u53EF\u68A6\u3002",
  313: "\u7535\u8424\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8424\u706B\u866B\u5B9D\u53EF\u68A6\u3002",
  314: "\u751C\u751C\u8424\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8424\u706B\u866B\u5B9D\u53EF\u68A6\u3002",
  315: "\u4F1A\u7528\u53F3\u624B\u548C\u5DE6\u624B\u5206\u522B\u653E\u51FA \uFF12\u79CD\u4E0D\u540C\u7684\u6BD2\u6765\u8FDB\u884C\u653B\u51FB\u3002\u9999\u6C14\u8D8A\u6D53\u8D8A\u6709\u7CBE\u795E\u3002",
  316: "\u6EB6\u98DF\u517D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u80C3\u888B\u5B9D\u53EF\u68A6\u3002",
  317: "\u541E\u98DF\u517D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6BD2\u888B\u5B9D\u53EF\u68A6\u3002",
  318: "\u62E5\u6709\u950B\u5229\u7684\u7259\u9F7F\u548C\u7ED3\u5B9E\u7684\u4E0B\u989A\u3002\u6C34\u624B\u4EEC\u7EDD\u4E0D\u4F1A\u4E3B\u52A8\u9760\u8FD1\u5229\u7259\u9C7C\u7684\u6816\u606F\u5730\u3002",
  319: "\u88AB\u79F0\u4E3A\u5927\u6D77\u6076\u9738\u3002\u8FDB\u5165\u5B83\u6816\u606F\u6D77\u57DF\u7684\u8239\u53EA\u4F1A\u65E0\u4E00\u4F8B\u5916\u5730\u906D\u5230\u88AD\u51FB\u3002",
  320: "\u559D\u5165\u5927\u91CF\u7684\u6D77\u6C34\u4E4B\u540E\uFF0C\u8EAB\u4F53\u4F1A\u9F13\u6210\u50CF\u7403\u4E00\u6837\u3002\u6BCF\u5929\u8981\u5403\u6389\uFF11\u5428\u7684\u98DF\u7269\u3002",
  321: "\u603B\u4E4B\uFF0C\u56E0\u4E3A\u8D85\u7EA7\u5DE8\u5927\u800C\u53D7\u6B22\u8FCE\u3002\u89C2\u770B\u543C\u9CB8\u738B\u5728\u5404\u5730\u90FD\u662F\u975E\u5E38\u53D7\u6B22\u8FCE\u7684\u6E38\u89C8\u9879\u76EE\u3002",
  322: "\u5446\u706B\u9A7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u8FDF\u949D\u5B9D\u53EF\u68A6\u3002",
  323: "\u55B7\u706B\u9A7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u55B7\u706B\u5B9D\u53EF\u68A6\u3002",
  324: "\u5728\u5F03\u7528\u7684\u7164\u77FF\u4E2D\u4F4F\u7740\u5F88\u591A\u7164\u70AD\u9F9F\uFF0C\u5B83\u4EEC\u4F1A\u4E0D\u505C\u5730\u6316\u6398\u7164\u70AD\u3002",
  325: "\u8DF3\u8DF3\u732A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5F39\u8DF3\u5B9D\u53EF\u68A6\u3002",
  326: "\u5657\u5657\u732A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u64CD\u7EB5\u5B9D\u53EF\u68A6\u3002",
  327: "\u6BCF\u4E00\u53EA\u8EAB\u4E0A\u7684\u6591\u70B9\u82B1\u7EB9\u90FD\u4E0D\u540C\u3002\u4F1A\u7528\u6643\u6643\u60A0\u60A0\u7684\u52A8\u4F5C\u7EDD\u5999\u5730\u8EB2\u907F\u5BF9\u624B\u7684\u653B\u51FB\u3002",
  328: "\u5EFA\u9020\u4E86\u7EDD\u5BF9\u65E0\u6CD5\u9003\u8131\u7684\u6363\u849C\u94B5\u72B6\u5DE2\u7A74\uFF0C\u5E76\u5728\u5DE2\u7A74\u91CC\u7B49\u7740\u730E\u7269\u81EA\u5DF1\u6389\u8FDB\u6765\u3002",
  329: "\u4E3A\u4E86\u8BA9\u7FC5\u8180\u6210\u957F\uFF0C\u6BCF\u5929\u8981\u7528\u6D88\u5316\u6DB2\u6EB6\u5316\u5E76\u5438\u98DF\u5927\u91CF\u7684\u730E\u7269\u3002",
  330: "\u7531\u4E8E\u5B83\u6325\u52A8\u7FC5\u8180\u7684\u58F0\u97F3\u597D\u4F3C\u5973\u6027\u4F18\u7F8E\u7684\u6B4C\u58F0\uFF0C\u56E0\u6B64\u88AB\u79F0\u4E3A\u6C99\u6F20\u7CBE\u7075\u3002",
  331: "\u523A\u7403\u4ED9\u4EBA\u638C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u4ED9\u4EBA\u638C\u5B9D\u53EF\u68A6\u3002",
  332: "\u68A6\u6B4C\u4ED9\u4EBA\u638C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u7A3B\u8349\u4EBA\u5B9D\u53EF\u68A6\u3002",
  333: "\u770B\u8D77\u6765\u50CF\u662F\u4E00\u56E2\u68C9\u82B1\u4E91\uFF0C\u56E0\u6B64\u4E0D\u6613\u88AB\u654C\u4EBA\u53D1\u73B0\u3002\u636E\u8BF4\u7FC5\u8180\u662F\u968F\u7740\u4E16\u4EE3\u6F14\u8FDB\u9010\u6E10\u53D8\u767D\u7684\u3002",
  334: "\u867D\u7136\u6027\u60C5\u6E29\u987A\uFF0C\u4F46\u5982\u679C\u88AB\u60F9\u6012\uFF0C\u5C31\u4F1A\u7528\u5C16\u9510\u7684\u53EB\u58F0\u5A01\u5413\u5BF9\u65B9\uFF0C\u5E76\u4E14\u6BEB\u4E0D\u7559\u60C5\u5730\u53D1\u52A8\u8FDB\u653B\u3002",
  335: "\u732B\u9F2C\u65A9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u732B\u9F2C\u5B9D\u53EF\u68A6\u3002",
  336: "\u996D\u5319\u86C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u7259\u86C7\u5B9D\u53EF\u68A6\u3002",
  337: "\u7B2C\u4E00\u6B21\u53D1\u73B0\u5B83\u662F\u5728 \uFF14\uFF10\u5E74\u524D\u9668\u77F3\u5760\u843D\u7684\u5730\u65B9\u3002\u53EA\u8981\u6CE8\u89C6\u654C\u4EBA\u5C31\u80FD\u4F7F\u5176\u5165\u7761\u3002",
  338: "\u592A\u9633\u80FD\u91CF\u662F\u5176\u529B\u91CF\u4E4B\u6E90\uFF0C\u6240\u4EE5\u767D\u5929\u4F1A\u5F88\u5F3A\u3002\u65CB\u8F6C\u65F6\u8EAB\u4F53\u4F1A\u53D1\u5149\u3002",
  339: "\u4F1A\u7528\uFF12\u6839\u957F\u957F\u7684\u80E1\u987B\u63A2\u7D22\u6D51\u6D4A\u7684\u6CB3\u5E95\u3002\u7528\u6E7F\u6ED1\u7684\u7C98\u819C\u4FDD\u62A4\u7740\u8EAB\u4F53\u3002",
  340: "\u4F1A\u5C06\u5927\u6CBC\u6CFD\u5212\u4E3A\u81EA\u5DF1\u7684\u9886\u5730\u3002\u5982\u679C\u6709\u654C\u4EBA\u63A5\u8FD1\u7684\u8BDD\uFF0C\u5B83\u5C31\u4F1A\u72C2\u66B4\u8D77\u6765\uFF0C\u5E76\u5F15\u53D1\u5927\u5730\u9707\u3002",
  341: "\u6765\u81EA\u4E8E\u5916\u56FD\u7684\u5B9D\u53EF\u68A6\uFF0C\u73B0\u5728\u5DF2\u7ECF\u56DE\u5F52\u4E86\u91CE\u751F\u73AF\u5883\u3002\u4E0D\u7BA1\u591A\u4E48\u6C61\u6D4A\u7684\u6CB3\u6C34\u90FD\u80FD\u9002\u5E94\u3002",
  342: "\u6709\u7740\u70ED\u7231\u6218\u6597\u7684\u6027\u683C\u3002\u5F53\u9047\u5230\u9760\u8FD1\u81EA\u5DF1\u9886\u5730\u7684\u5BF9\u624B\uFF0C\u4F1A\u6BEB\u4E0D\u7559\u60C5\u5730\u5C06\u4E4B\u6253\u5012\u3002",
  343: "\u5728\u53E4\u4EE3\u9057\u8FF9\u88AB\u53D1\u73B0\u3002\u4F1A\u4E00\u8FB9\u65CB\u8F6C\u4E00\u8FB9\u79FB\u52A8\u3002\u665A\u4E0A\u7761\u89C9\u7684\u65F6\u5019\u4E5F\u662F\u5355\u811A\u7AD9\u7740\u3002",
  344: "\u4F3C\u4E4E\u662F\u4ECE\u53E4\u4EE3\u4EBA\u505A\u7684\u6CE5\u5076\u8BDE\u751F\u800C\u6765\u7684\u5B9D\u53EF\u68A6\u3002\u80FD\u9760\u5FF5\u529B\u6D6E\u5728\u7A7A\u4E2D\u79FB\u52A8\u3002",
  345: "\u4F1A\u5438\u9644\u5728\u6D77\u5E95\u5CA9\u77F3\u4E0A\uFF0C\u7528\u82B1\u74E3\u4E00\u6837\u7684\u89E6\u624B\u7F20\u4F4F\u63A5\u8FD1\u81EA\u5DF1\u7684\u730E\u7269\u3002",
  346: "\u7528\u89E6\u624B\u5C06\u730E\u7269\u7F20\u4F4F\u540E\uFF0C\u4F1A\u7528\u6D88\u5316\u6DB2\u5C06\u5176\u6EB6\u5316\uFF0C\u7136\u540E\u5438\u6536\u5176\u4E2D\u7684\u517B\u5206\u3002",
  347: "\u4F1A\u628A\uFF18\u6839\u7FC5\u8180\u5F53\u505A\u8239\u6868\u5212\u6C34\uFF0C\u5E76\u4E14\u6E38\u6CF3\u7684\u901F\u5EA6\u76F8\u5F53\u5FEB\u3002\u662F\u866B\u5B9D\u53EF\u68A6\u7684\u4E00\u79CD\u7956\u5148\u3002",
  348: "\u6816\u606F\u5728\u9646\u5730\uFF0C\u4F46\u4E5F\u64C5\u957F\u6E38\u6CF3\u3002\u4F1A\u6F5C\u5165\u5927\u6D77\u5BFB\u627E\u730E\u7269\uFF0C\u7528\u950B\u5229\u7684\u722A\u5B50\u7ED9\u4E88\u81F4\u547D\u4E00\u51FB\u3002",
  349: "\u867D\u7136\u5916\u8868\u4E11\u964B\uFF0C\u4F46\u62E5\u6709\u987D\u5F3A\u7684\u751F\u547D\u529B\uFF0C\u53EA\u8981\u5C11\u91CF\u7684\u6C34\u5C31\u80FD\u5B58\u6D3B\u3002",
  350: "\u636E\u8BF4\u76EE\u7779\u4E86\u7F8E\u7EB3\u65AF\u7F8E\u4E3D\u8EAB\u59FF\u7684\u4EBA\uFF0C\u5FC3\u4E2D\u4E00\u5207\u7684\u6124\u6068\u90FD\u80FD\u5F97\u5230\u629A\u6170\u3002",
  351: "\u6837\u5B50\u4F1A\u6839\u636E\u5929\u6C14\u53D1\u751F\u53D8\u5316\u3002\u5929\u6C14\u8D8A\u6076\u52A3\uFF0C\u6027\u683C\u4E5F\u4F1A\u53D8\u5F97\u8D8A\u66B4\u8E81\u3002",
  352: "\u5728\u4E0D\u9690\u8EAB\u7684\u65F6\u5019\uFF0C\u8EAB\u4F53\u7684\u989C\u8272\u4E5F\u4F1A\u968F\u7740\u5FC3\u60C5\u548C\u72B6\u6001\u6539\u53D8\u3002\u989C\u8272\u8D8A\u6D53\u7684\u65F6\u5019\u8D8A\u6709\u7CBE\u795E\u3002",
  353: "\u6D41\u4F20\u7740\u8FD9\u6837\u7684\u53E4\u8001\u4FD7\u8BED\uFF0C\u65E5\u66AE\u65F6\u5206\uFF0C\u4E0D\u8981\u53BB\u6392\u5217\u7740\u6028\u5F71\u5A03\u5A03\u7684\u623F\u5B50\u3002",
  354: "\u56E0\u88AB\u4E22\u5F03\u7684\u6028\u5FF5\u800C\u8BDE\u751F\u3002\u542C\u8BF4\uFF0C\u5982\u679C\u6EE1\u8DB3\u5B83\u53D7\u91CD\u89C6\u7684\u9700\u6C42\uFF0C\u5C31\u4F1A\u53D8\u56DE\u539F\u6765\u7684\u73A9\u5076\u3002",
  355: "\u4F1A\u8BA9\u8EAB\u4F53\u53D8\u900F\u660E\uFF0C\u7136\u540E\u5077\u5077\u5730\u9760\u8FD1\u730E\u7269\u3002\u62E5\u6709\u7A7F\u8FC7\u539A\u5899\u58C1\u7684\u80FD\u529B\u3002",
  356: "\u5BFB\u627E\u6E38\u8D70\u7684\u7075\u9B42\uFF0C\u5438\u5165\u81EA\u5DF1\u7A7A\u6D1E\u7684\u8EAB\u4F53\u91CC\u3002\u6CA1\u4EBA\u77E5\u9053\u88AB\u5438\u5165\u540E\u4F1A\u53D1\u751F\u4EC0\u4E48\u4E8B\u3002",
  357: "\u8116\u5B50\u4E0A\u7684\u90A3\u4E32\u6C34\u679C\u5F88\u7F8E\u5473\uFF0C\u5F88\u53D7\u6B22\u8FCE\u3002\u5728\u6E29\u6696\u7684\u5730\u65B9\uFF0C\u6709\u8BB8\u591A\u57F9\u80B2\u70ED\u5E26\u9F99\u7684\u7267\u573A\u3002",
  358: "\u98CE\u94C3\u94C3\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u98CE\u94C3\u5B9D\u53EF\u68A6\u3002",
  359: "\u7531\u4E8E\u62E5\u6709\u611F\u77E5\u5371\u9669\u7684\u80FD\u529B\uFF0C\u56E0\u6B64\u5B83\u88AB\u4EBA\u4EEC\u8BEF\u89E3\u4E3A\u662F\u4F1A\u62DB\u6765\u707E\u7978\u7684\u5B9D\u53EF\u68A6\u3002",
  360: "\u5177\u6709\u96C6\u4F53\u884C\u52A8\u7684\u4E60\u6027\u3002\u7761\u89C9\u7684\u65F6\u5019\u4F1A\u805A\u96C6\u5728\u6D1E\u7A9F\u4E2D\uFF0C\u548C\u4F19\u4F34\u4EEC\u628A\u8EAB\u4F53\u6328\u5728\u4E00\u8D77\u3002",
  361: "\u53EA\u80FD\u5728\u5BD2\u51B7\u7684\u571F\u5730\u4E0A\u751F\u5B58\u3002\u5373\u4F7F\u5728\u96F6\u4E0B\uFF11\uFF10\uFF10\u5EA6\u7684\u73AF\u5883\u4E0B\u4E5F\u80FD\u5145\u6EE1\u6D3B\u529B\u5730\u5230\u5904\u8E66\u8E66\u8DF3\u8DF3\u3002",
  362: "\u7528\u4EE4\u7A7A\u6C14\u4E2D\u7684\u6C34\u5206\u77AC\u95F4\u51BB\u7ED3\u7684\u529B\u91CF\uFF0C\u5C06\u730E\u7269\u51B0\u51BB\u8D77\u6765\u3002",
  363: "\u4F1A\u6F02\u6D6E\u5728\u6CE2\u6D6A\u5F53\u4E2D\u89C2\u5BDF\u5927\u6D77\u7684\u72B6\u51B5\u3002\u4E00\u65E6\u53D1\u73B0\u730E\u7269\uFF0C\u5C31\u4F1A\u901A\u77E5\u7FA4\u4F53\u91CC\u7684\u5E1D\u7259\u6D77\u72EE\u3002",
  364: "\u4E0D\u7BA1\u662F\u6D77\u8C79\u7403\u8FD8\u662F\u7CBE\u7075\u7403\uFF0C\u53EA\u8981\u662F\u5706\u7684\u7269\u4F53\u90FD\u4F1A\u9876\u5728\u9F3B\u5B50\u4E0A\u8F6C\u6765\u8F6C\u53BB\u3002",
  365: "\u5B83\u7684\u7360\u7259\u4E00\u751F\u90FD\u4F1A\u6301\u7EED\u751F\u957F\u3002\u5373\u4F7F\u5728\u6218\u6597\u4E2D\u88AB\u6298\u65AD\u4E5F\u80FD\u9010\u6E10\u6062\u590D\uFF0C\u53EA\u9700\u8981\uFF11\u5E74\u7684\u65F6\u95F4\u4FBF\u80FD\u5B8C\u597D\u5982\u521D\u3002",
  366: "\u73CD\u73E0\u8D1D\u7684\u73CD\u73E0\u975E\u5E38\u8D35\u91CD\u3002\u636E\u8BF4\uFF0C\u5176\u4EF7\u503C\u6216\u8BB8\u662F\u5927\u820C\u8D1D\u73CD\u73E0\u7684\uFF11\uFF10\u500D\u4EE5\u4E0A\u3002",
  367: "\u6816\u606F\u5728\u6DF1\u6D77\u4E2D\u3002\u4F20\u8BF4\uFF0C\u5982\u679C\u730E\u6591\u9C7C\u88AB\u51B2\u4E0A\u6C99\u6EE9\uFF0C\u5C31\u4F1A\u6709\u4E0D\u7965\u7684\u4E8B\u60C5\u53D1\u751F\u3002",
  368: "\u5438\u98DF\u730E\u7269\u7684\u4F53\u6DB2\u3002\u5269\u4E0B\u7684\u8089\u4F1A\u6C89\u5165\u6D77\u5E95\uFF0C\u6210\u4E3A\u5176\u4ED6\u5B9D\u53EF\u68A6\u7684\u98DF\u7269\u3002",
  369: "\u5728\u6DF1\u6D77\u8C03\u67E5\u4E2D\u88AB\u53D1\u73B0\u7684\u5B9D\u53EF\u68A6\u3002\u6837\u5B50\u5728\uFF11\u4EBF\u5E74\u95F4\u90FD\u6CA1\u6709\u4EFB\u4F55\u53D8\u5316\uFF0C\u88AB\u4EBA\u4EEC\u79F0\u4E3A\u6D3B\u5316\u77F3\u3002",
  370: "\u6E29\u6696\u6D77\u57DF\u7684\u73CA\u745A\u7901\u662F\u5B83\u7684\u6816\u606F\u5730\u3002\u7279\u522B\u559C\u6B22\u5728\u592A\u9633\u73CA\u745A\u7684\u679D\u6761\u95F4\u7761\u89C9\u3002",
  371: "\u4E0D\u4F1A\u6210\u7FA4\u7ED3\u961F\uFF0C\u559C\u6B22\u5355\u72EC\u751F\u6D3B\u3002\u8111\u888B\u5F88\u786C\uFF0C\u53EA\u8981\u731B\u5730\u4E00\u649E\uFF0C\u5C31\u80FD\u628A\u575A\u786C\u7684\u5CA9\u77F3\u4E00\u5206\u4E3A\u4E8C\u3002",
  372: "\u53EF\u4EE5\u4E0D\u5403\u98DF\u7269\u5FCD\u53D7\u9965\u997F\u3002\u636E\u8BF4\u5F53\u5B83\u7528\u5C3D\u79EF\u84C4\u7684\u80FD\u91CF\u540E\uFF0C\u5C31\u4F1A\u5F00\u59CB\u8FDB\u5316\u3002",
  373: "\u867D\u7136\u5728\u7A7A\u4E2D\u7FF1\u7FD4\u80FD\u591F\u8BA9\u5B83\u4E50\u5728\u5176\u4E2D\uFF0C\u4F46\u662F\u4E00\u65E6\u88AB\u60F9\u6012\uFF0C\u5C31\u4F1A\u5927\u95F9\u4E00\u756A\uFF0C\u4E0D\u53EF\u6536\u62FE\u3002",
  374: "\u8EAB\u4F53\u7684\u7EC6\u80DE\u7531\u78C1\u94C1\u6784\u6210\u3002\u5FAA\u73AF\u4E8E\u5168\u8EAB\u7684\u4E0D\u662F\u8840\u6DB2\uFF0C\u800C\u662F\u78C1\u529B\u3002",
  375: "\u4F9D\u9760\u78C1\u529B\u98DE\u884C\u3002\u80FD\u591F\u5728\u7A7A\u4E2D\u4EE5\u9AD8\u901F\u7A7F\u8FC7\u9669\u5CFB\u7684\u5C71\u5CB3\uFF0C\u8BA9\u8FFD\u6355\u7684\u730E\u7269\u65E0\u5904\u53EF\u9003\u3002",
  376: "\uFF12\u53EA\u91D1\u5C5E\u602A\u7EC4\u5408\u8D77\u6765\u7684\u6837\u5B50\u3002\u8FD0\u7528\u582A\u6BD4\u8D85\u7EA7\u8BA1\u7B97\u673A\u7684\u5934\u8111\u6253\u8D25\u654C\u4EBA\u3002",
  377: "\u4EBA\u4EEC\u901A\u8FC7\u6700\u65B0\u7684\u79D1\u5B66\u6280\u672F\u5BF9\u5B83\u7684\u5CA9\u77F3\u8EAB\u4F53\u505A\u4E86\u8C03\u67E5\uFF0C\u4F46\u662F\u5E76\u672A\u53D1\u73B0\u5927\u8111\u548C\u5FC3\u810F\u3002",
  378: "\u62E5\u6709\u4E00\u526F\u7531\u51B0\u6784\u6210\u7684\u8EAB\u4F53\u3002\u636E\u8BF4\u662F\u8BDE\u751F\u4E8E\u51B0\u6CB3\u65F6\u671F\u51BB\u5F97\u539A\u539A\u5B9E\u5B9E\u7684\u51B0\u5757\u4E4B\u4E0B\u3002",
  379: "\u636E\u8BF4\u8BDE\u751F\u4E8E\u5730\u5E54\u4E4B\u4E2D\uFF0C\u5728\u8DDD\u4ECA\u7EA6\uFF11\u4E07\u5E74\u524D\u73B0\u8EAB\u4E8E\u5730\u9762\u4E4B\u4E0A\u3002",
  380: "\u62C9\u5E1D\u4E9A\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u65E0\u9650\u5B9D\u53EF\u68A6\u3002",
  381: "\u62C9\u5E1D\u6B27\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u65E0\u9650\u5B9D\u53EF\u68A6\u3002",
  382: "\u76D6\u6B27\u5361\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u6D77\u5E95\u5B9D\u53EF\u68A6\u3002",
  383: "\u56FA\u62C9\u591A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5927\u9646\u5B9D\u53EF\u68A6\u3002",
  384: "\u70C8\u7A7A\u5750\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\u5929\u7A7A\u5B9D\u53EF\u68A6\u3002",
  385: "\u4F20\u8BF4\u5F53\u5B83\u4ECE\uFF11\uFF10\uFF10\uFF10\u5E74\u7684\u6C89\u7761\u4E2D\u9192\u6765\u65F6\uFF0C\u4F1A\u5B9E\u73B0\u5199\u5728\u5B83\u5934\u90E8\u8BB8\u613F\u7B3A\u4E0A\u7684\u613F\u671B\u3002",
  386: "\u4EE3\u6B27\u5947\u5E0C\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E09\u4E16\u4EE3\u7684\uFF24\uFF2E\uFF21\u5B9D\u53EF\u68A6\u3002",
  387: "\u8349\u82D7\u9F9F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u5AE9\u53F6\u5B9D\u53EF\u68A6\u3002",
  388: "\u6811\u6797\u9F9F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6811\u4E1B\u5B9D\u53EF\u68A6\u3002",
  389: "\u571F\u53F0\u9F9F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u5927\u9646\u5B9D\u53EF\u68A6\u3002",
  390: "\u5C0F\u706B\u7130\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u5C0F\u7334\u5B9D\u53EF\u68A6\u3002",
  391: "\u731B\u706B\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u987D\u76AE\u5B9D\u53EF\u68A6\u3002",
  392: "\u70C8\u7130\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u706B\u7130\u5B9D\u53EF\u68A6\u3002",
  393: "\u6CE2\u52A0\u66FC\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u4F01\u9E45\u5B9D\u53EF\u68A6\u3002",
  394: "\u6CE2\u7687\u5B50\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u4F01\u9E45\u5B9D\u53EF\u68A6\u3002",
  395: "\u5E1D\u738B\u62FF\u6CE2\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u7687\u5E1D\u5B9D\u53EF\u68A6\u3002",
  396: "\u59C6\u514B\u513F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u690B\u9E1F\u5B9D\u53EF\u68A6\u3002",
  397: "\u59C6\u514B\u9E1F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u690B\u9E1F\u5B9D\u53EF\u68A6\u3002",
  398: "\u59C6\u514B\u9E70\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u731B\u79BD\u5B9D\u53EF\u68A6\u3002",
  399: "\u5927\u7259\u72F8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u5706\u9F20\u5B9D\u53EF\u68A6\u3002",
  400: "\u5927\u5C3E\u72F8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6CB3\u72F8\u5B9D\u53EF\u68A6\u3002",
  401: "\u5706\u6CD5\u5E08\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u87CB\u87C0\u5B9D\u53EF\u68A6\u3002",
  402: "\u97F3\u7BB1\u87C0\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u87CB\u87C0\u5B9D\u53EF\u68A6\u3002",
  403: "\u4F53\u6BDB\u901A\u7535\u540E\u5C31\u4F1A\u53D1\u5149\u3002\u4F1A\u6447\u6643\u660E\u4EAE\u53D1\u5149\u7684\u5C3E\u5DF4\u5C16\u7AEF\u6765\u5411\u4F19\u4F34\u53D1\u9001\u4FE1\u53F7\u3002",
  404: "\u9047\u5230\u654C\u4EBA\u65F6\u4F1A\u4ECE\u811A\u4F38\u51FA\u6709\u7740\u767E\u4E07\u4F0F\u7279\u5A01\u529B\u7684\u722A\u5B50\u6765\u8FCE\u6218\u3002",
  405: "\u7531\u4E8E\u900F\u89C6\u9700\u8981\u6D88\u8017\u5927\u91CF\u7684\u7535\u80FD\uFF0C\u56E0\u6B64\u5B83\u4F1A\u7761\u5F88\u957F\u65F6\u95F4\u6765\u79EF\u84C4\u80FD\u91CF\u3002",
  406: "\u5BF9\u6C14\u6E29\u7684\u53D8\u5316\u5F88\u654F\u611F\u3002\u5F53\u5B83\u5F00\u59CB\u6253\u5F00\u82B1\u82DE\uFF0C\u4FBF\u662F\u51AC\u53BB\u6625\u6765\u4E4B\u65F6\u3002",
  407: "\u53F3\u624B\u7684\u6BD2\u662F\u901F\u6548\u7684\uFF0C\u5DE6\u624B\u7684\u6BD2\u5219\u662F\u6162\u6027\u7684\u3002\u65E0\u8BBA\u54EA\u8FB9\u7684\u6BD2\u6027\u90FD\u80FD\u81F4\u547D\u3002",
  408: "\u575A\u786C\u7684\u5934\u76D6\u9AA8\u662F\u5176\u7279\u5F81\u3002\u4F1A\u7528\u5934\u9524\u649E\u65AD\u6811\u6728\uFF0C\u5403\u6811\u4E0A\u7ED3\u7684\u6811\u679C\u3002",
  409: "\u64C5\u957F\u5934\u9524\u7684\u53E4\u4EE3\u5B9D\u53EF\u68A6\u3002\u56E0\u4E3A\u5927\u8111\u771F\u7684\u5F88\u5C0F\uFF0C\u6240\u4EE5\u4E5F\u6709\u8BF4\u6CD5\u5B83\u662F\u56E0\u611A\u7B28\u800C\u706D\u4EA1\u7684\u3002",
  410: "\u867D\u7136\u4ECE\u592A\u53E4\u65F6\u4EE3\u7684\u5730\u5C42\u4E2D\u53D1\u73B0\u4E86\u5B83\u7684\u5316\u77F3\uFF0C\u4F46\u5C1A\u672A\u53D1\u73B0\u9664\u4E86\u8138\u4EE5\u5916\u7684\u90E8\u5206\u3002",
  411: "\u5927\u7EA6\uFF11\u4EBF\u5E74\u524D\u7684\u5B9D\u53EF\u68A6\u3002\u6781\u5176\u7ED3\u5B9E\u7684\u8138\u6709\u7740\u8D85\u8D8A\u94A2\u94C1\u7684\u786C\u5EA6\u3002",
  412: "\u7ED3\u8349\u513F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u84D1\u8863\u866B\u5B9D\u53EF\u68A6\u3002",
  413: "\u7ED3\u8349\u8D35\u5987\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u84D1\u8863\u866B\u5B9D\u53EF\u68A6\u3002",
  414: "\u7EC5\u58EB\u86FE\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u84D1\u8863\u86FE\u5B9D\u53EF\u68A6\u3002",
  415: "\u4ECE\u65E9\u5230\u665A\u90FD\u5728\u91C7\u96C6\u82B1\u871C\u3002\u8FD9\u4E00\u5207\u90FD\u662F\u4E3A\u4E86\u81EA\u5DF1\u7684\u65CF\u7FA4\u548C\u8702\u5973\u738B\u3002",
  416: "\u80FD\u91CA\u653E\u8D8A\u591A\u8D39\u6D1B\u8499\u7684\u8702\u5973\u738B\uFF0C\u5C31\u80FD\u8BA9\u8D8A\u591A\u7684\u4E09\u871C\u8702\u542C\u4ECE\u81EA\u5DF1\u7684\u6307\u6325\u3002",
  417: "\u5E15\u5947\u5229\u5179\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u7535\u677E\u9F20\u5B9D\u53EF\u68A6\u3002",
  418: "\u6CF3\u5708\u9F2C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6D77\u9F2C\u5B9D\u53EF\u68A6\u3002",
  419: "\u6D6E\u6F5C\u9F2C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6D77\u9F2C\u5B9D\u53EF\u68A6\u3002",
  420: "\u8EAB\u4F53\u8D8A\u7EA2\u7684\u6A31\u82B1\u5B9D\u542B\u6709\u7684\u8425\u517B\u8D8A\u4E30\u5BCC\uFF0C\u5473\u9053\u4E5F\u5F88\u751C\u5F88\u597D\u5403\u3002",
  421: "\u76D6\u8D77\u6765\u7684\u82B1\u74E3\u5F88\u786C\u3002\u5373\u4F7F\u88AB\u9E1F\u5B9D\u53EF\u68A6\u5544\u5230\uFF0C\u4E5F\u5B8C\u5168\u6CA1\u95EE\u9898\u3002",
  422: "\u5982\u679C\u7528\u529B\u6309\u4F4F\u5B83\uFF0C\u5B83\u5C31\u4F1A\u5206\u6CCC\u51FA\u795E\u79D8\u7684\u7D2B\u8272\u6DB2\u4F53\u3002\u867D\u7136\u6DB2\u4F53\u65E0\u5BB3\uFF0C\u4E0D\u8FC7\u9ECF\u7CCA\u7CCA\u7684\u3002",
  423: "\u8EAB\u4F53\u8F6F\u762B\u762B\u7684\u4F46\u5341\u5206\u5F3A\u97E7\u3002\u56E0\u4E3A\u5B83\u8EAB\u4F53\u7684\u8F6F\u5EA6\u53EF\u4EE5\u5E2E\u52A9\u5206\u6563\u5B83\u6240\u53D7\u5230\u7684\u51B2\u51FB\u3002",
  424: "\u65E0\u8BBA\u505A\u4EC0\u4E48\u90FD\u4F1A\u7528\u5230\u5C3E\u5DF4\u3002\u5982\u679C\u88AB\u5B83\u7684\uFF12\u6761\u5C3E\u5DF4\u62B1\u7D27\uFF0C\u90A3\u5C31\u8BC1\u660E\u662F\u771F\u7684\u548C\u4F60\u5F88\u4EB2\u8FD1\u3002",
  425: "\u56E0\u9B42\u9B44\u805A\u96C6\u5728\u4E00\u8D77\u800C\u8BDE\u751F\u3002\u5230\u4E86\u6E7F\u6C14\u5927\u7684\u5B63\u8282\u5C31\u6709\u53EF\u80FD\u5927\u91CF\u51FA\u73B0\u3002",
  426: "\u4F1A\u6293\u4F4F\u4EBA\u548C\u5B9D\u53EF\u68A6\uFF0C\u7136\u540E\u8FD0\u5230\u67D0\u4E2A\u5730\u65B9\u3002\u6CA1\u4EBA\u77E5\u9053\u90A3\u5730\u65B9\u662F\u54EA\u91CC\u3002",
  427: "\u4F1A\u5229\u7528\u628A\u5377\u5377\u7684\u8033\u6735\u4F38\u76F4\u65F6\u4EA7\u751F\u7684\u5A01\u529B\u8FDB\u884C\u653B\u51FB\u3002\u8D8A\u8BAD\u7EC3\uFF0C\u8FD9\u4E00\u62DB\u5F0F\u7684\u5A01\u529B\u5C31\u8D8A\u5F3A\u3002",
  428: "\u5F53\u9AD8\u6E29\u7684\u5B63\u8282\u7ED3\u675F\u540E\uFF0C\u5C31\u4F1A\u6362\u4E0A\u5BCC\u542B\u7A7A\u6C14\u7684\u4F53\u6BDB\uFF0C\u51C6\u5907\u62B5\u5FA1\u5BD2\u51B7\u3002",
  429: "\u4F1A\u541F\u8BF5\u8BC5\u5492\u7684\u8BED\u8A00\uFF0C\u8BA9\u5BF9\u65B9\u6781\u5EA6\u5934\u75BC\uFF0C\u6216\u662F\u770B\u5230\u6050\u6016\u7684\u5E7B\u89C9\uFF0C\u6DF1\u53D7\u6298\u78E8\u3002",
  430: "\u548C\u654C\u4EBA\u6218\u6597\u7684\u57FA\u672C\u90FD\u662F\u8DDF\u73ED\u3002\u53EA\u6709\u5728\u6700\u540E\u523A\u5165\u5BF9\u624B\u7684\u81F4\u547D\u4E00\u51FB\u624D\u4F1A\u5F04\u810F\u81EA\u5DF1\u7684\u624B\u3002",
  431: "\u9B45\u529B\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u88C5\u4E56\u5B9D\u53EF\u68A6\u3002",
  432: "\u4E1C\u65BD\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u864E\u6591\u732B\u5B9D\u53EF\u68A6\u3002",
  433: "\u94C3\u94DB\u54CD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u94C3\u94DB\u5B9D\u53EF\u68A6\u3002",
  434: "\u8981\u662F\u5B83\u7FD8\u8D77\u5C3E\u5DF4\u628A\u5C41\u80A1\u5BF9\u51C6\u4E86\u4F60\uFF0C\u8BF7\u4E00\u5B9A\u8981\u5C0F\u5FC3\u3002\u56E0\u4E3A\u8FD9\u8868\u793A\u5B83\u5C06\u8981\u55B7\u51FA\u8DB3\u4EE5\u8BA9\u4EBA\u7A92\u606F\u7684\u81ED\u6DB2\u3002",
  435: "\u4ECE\u5C3E\u5DF4\u5C16\u7AEF\u55B7\u51FA\u7684\u6DB2\u4F53\u5E26\u6709\u5F3A\u70C8\u7684\u6076\u81ED\u3002\u4F1A\u5728\u5730\u9762\u4E0A\u6316\u6D1E\u5EFA\u9020\u5DE2\u7A74\u3002",
  436: "\u867D\u7136\u4EBA\u4EEC\u8BF4\u628A\u94DC\u955C\u602A\u6253\u78E8\u5230\u53D1\u5149\uFF0C\u5B83\u5C31\u80FD\u6620\u7167\u51FA\u771F\u76F8\uFF0C\u4F46\u5176\u5B9E\u5B83\u975E\u5E38\u8BA8\u538C\u88AB\u6253\u78E8\u3002",
  437: "\u5B83\u8EAB\u4E0A\u7684\u7EB9\u8DEF\u8BA9\u8BB8\u591A\u5B66\u8005\u90FD\u8BA4\u4E3A\u5B83\u539F\u672C\u5E76\u4E0D\u5B58\u5728\u4E8E\u4F3D\u52D2\u5C14\u3002",
  438: "\u6816\u606F\u5728\u7A7A\u6C14\u5E72\u71E5\u5CA9\u77F3\u88F8\u9732\u7684\u5730\u65B9\u3002\u7A7A\u6C14\u8D8A\u662F\u5E72\u71E5\uFF0C\u5B83\u8EAB\u4E0A\u7684\u7EFF\u7403\u5C31\u8D8A\u662F\u4F1A\u6CDB\u51FA\u6697\u6DE1\u7684\u5149\u6CFD\u3002",
  439: "\u50CF\u5F92\u5F1F\u4E00\u6837\u8DDF\u968F\u7740\u64C5\u957F\u8DF3\u821E\u7684\u8E0F\u51B0\u4EBA\u5076\uFF0C\u62FC\u547D\u6A21\u4EFF\u5B83\u7684\u821E\u6B65\u3002",
  440: "\u4F1A\u628A\u81EA\u5DF1\u73CD\u8D35\u7684\u6D51\u5706\u77F3\u5934\u501F\u7ED9\u5173\u7CFB\u53D8\u5F97\u5F88\u8981\u597D\u7684\u5BF9\u8C61\u3002\u5982\u679C\u4E0D\u8FD8\u7ED9\u5B83\uFF0C\u5B83\u4FBF\u4F1A\u5927\u54ED\u5927\u95F9\u3002",
  441: "\u8052\u566A\u9E1F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u97F3\u7B26\u5B9D\u53EF\u68A6\u3002",
  442: "\u603B\u662F\u4F5C\u6076\u591A\u7AEF\uFF0C\u4E8E\u662F\u88AB\u4F7F\u7528\u795E\u5947\u6CD5\u672F\u7684\u65C5\u4EBA\u7ED1\u7F1A\u5728\u6954\u77F3\u91CC\u3002",
  443: "\u9047\u5230\u4F1A\u52A8\u7684\u4E1C\u897F\u5C31\u4F1A\u6251\u4E0A\u53BB\u5C06\u5176\u62C9\u56DE\u5230\u81EA\u5DF1\u4F4F\u7684\u6A2A\u6D1E\u5185\u3002\u867D\u7136\u5634\u5F88\u5927\uFF0C\u4F46\u80C3\u53E3\u5374\u6BD4\u8F83\u5C0F\u3002",
  444: "\u4F1A\u628A\u5B9D\u77F3\u57CB\u85CF\u5728\u6816\u606F\u7684\u6D1E\u7A9F\u5185\u3002\u5165\u4FB5\u8005\u95EF\u5165\u6D1E\u7A9F\u540E\uFF0C\u4F1A\u7ACB\u523B\u88AB\u5B83\u7528\u722A\u5B50\u548C\u7259\u9F7F\u6495\u788E\u3002",
  445: "\u8EAB\u624B\u5728\u9646\u5730\u4E0A\u4E5F\u5F88\u77EB\u6377\uFF0C\u5728\u96EA\u5C71\u4E0A\u4F1A\u8D76\u5728\u8EAB\u4F53\u51BB\u50F5\u524D\u5E72\u6389\u730E\u7269\u5E76\u8FD4\u56DE\u4F4F\u5904\u3002",
  446: "\u5728\u4F53\u6BDB\u4E0B\u9762\u50A8\u5B58\u98DF\u7269\u3002\u5982\u679C\u662F\u81EA\u5DF1\u4FE1\u8D56\u7684\u5BF9\u8C61\uFF0C\u4E5F\u4F1A\u628A\u98DF\u7269\u5206\u7ED9\u5BF9\u65B9\u4E00\u53E3\u3002",
  447: "\u9664\u4E86\u80FD\u8BFB\u61C2\u5BF9\u624B\u7684\u611F\u60C5\uFF0C\u4E5F\u80FD\u4EE5\u201C\u6CE2\u5BFC\u201D\u8FD9\u79CD\u5F62\u5F0F\u7684\u6CE2\u6765\u89C2\u5BDF\u5927\u81EA\u7136\u7684\u6837\u5B50\u3002",
  448: "\u4ED6\u80FD\u7406\u89E3\u4EBA\u7C7B\u7684\u60F3\u6CD5\uFF0C\u56E0\u6B64\u53EA\u4F1A\u53BB\u4EB2\u8FD1\u5185\u5FC3\u7AEF\u6B63\u7684\u8BAD\u7EC3\u5BB6\u3002",
  449: "\u4E3B\u8981\u5728\u767D\u5929\u6D3B\u52A8\u3002\u56E0\u4E3A\u6C99\u6F20\u7684\u591C\u665A\u4F1A\u964D\u6E29\uFF0C\u6240\u4EE5\u4F1A\u94BB\u5230\u6C99\u5B50\u7684\u6DF1\u5904\u7761\u89C9\u3002",
  450: "\u751F\u6C14\u7684\u65F6\u5019\u975E\u5E38\u51F6\u66B4\u3002\u4F1A\u55B7\u51FA\u50A8\u5B58\u5728\u4F53\u5185\u7684\u6C99\u5B50\u6765\u5F15\u53D1\u6C99\u5C18\u66B4\u3002",
  451: "\u7528\u5C3E\u5DF4\u4E0A\u5E26\u6BD2\u7684\u94A9\u722A\u88AD\u51FB\u5BF9\u624B\u3002\u4E00\u65E6\u88AB\u5939\u4F4F\uFF0C\u6BD2\u7D20\u5C31\u4F1A\u6269\u6563\u5F00\u6765\uFF0C\u5BFC\u81F4\u5168\u8EAB\u65E0\u6CD5\u52A8\u5F39\u3002",
  452: "\u867D\u7136\u72F0\u72DE\u51F6\u731B\u5230\u88AB\u4EBA\u4EEC\u79F0\u4E3A\u6C99\u4E4B\u6076\u9B54\uFF0C\u4F46\u5728\u6CB3\u9A6C\u517D\u9762\u524D\u5374\u8868\u73B0\u5F97\u4F4E\u8C03\u6E29\u987A\u3002",
  453: "\u6BD2\u7D20\u5728\u7A00\u91CA\u540E\u80FD\u5236\u6210\u836F\u54C1\u3002\u5B83\u662F\u5236\u836F\u516C\u53F8\u7684\u5409\u7965\u7269\uFF0C\u5E7F\u53D7\u4F17\u4EBA\u7684\u6B22\u8FCE\u3002",
  454: "\u5236\u670D\u4E86\u730E\u7269\u4E4B\u540E\uFF0C\u4FBF\u4F1A\u5471\u5471\u5730\u53D1\u51FA\u80DC\u5229\u7684\u6B22\u547C\u3002\u4E0E\u87FE\u870D\u738B\u662F\u76F8\u8FD1\u7684\u7269\u79CD\u3002",
  455: "\u5C16\u7259\u7B3C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6355\u866B\u5B9D\u53EF\u68A6\u3002",
  456: "\u7528\u53D1\u5149\u7684\u5C3E\u9CCD\u5F15\u8BF1\u730E\u7269\u3002\u767D\u5929\u4F1A\u5728\u6D77\u9762\u9644\u8FD1\uFF0C\u5230\u4E86\u591C\u91CC\u5C31\u5411\u6D77\u7684\u6DF1\u5904\u79FB\u52A8\u3002",
  457: "\u50CF\u662F\u722C\u884C\u4E00\u6837\u5728\u6DF1\u6D77\u7684\u6D77\u5E95\u6E38\u6CF3\u3002\u9CCD\u4E0A\u53D1\u51FA\u7684\u5145\u6EE1\u5E7B\u60F3\u7684\u5149\u5C31\u50CF\u662F\u591C\u7A7A\u7684\u661F\u661F\u3002",
  458: "\u6DF7\u5728\u94C1\u70AE\u9C7C\u7684\u5927\u7FA4\u91CC\u6E38\u6CF3\u3002\u53D7\u5230\u654C\u4EBA\u88AD\u51FB\u7684\u65F6\u5019\uFF0C\u4F1A\u548C\u94C1\u70AE\u9C7C\u4EEC\u5E76\u80A9\u4F5C\u6218\u3002",
  459: "\u96EA\u7B20\u602A\u809A\u5B50\u4E0A\u7ED3\u51FA\u6765\u7684\u53E3\u611F\u597D\u4F3C\u51B0\u68CD\u7684\u6811\u679C\u662F\u4F3D\u52D2\u5C14\u7684\u706B\u7EA2\u4E0D\u5012\u7FC1\u4EEC\u7684\u6700\u7231\u3002",
  460: "\u4F1A\u5F15\u53D1\u66B4\u98CE\u96EA\u7684\u5B9D\u53EF\u68A6\u3002\u53EA\u8981\u5B83\u6447\u52A8\u5DE8\u5927\u7684\u8EAB\u4F53\uFF0C\u5468\u56F4\u7ACB\u523B\u4F1A\u53D8\u5F97\u4E00\u7247\u96EA\u767D\u3002",
  461: "\u901A\u8FC7\u7528\u722A\u5B50\u7559\u4E0B\u8BB0\u53F7\u6765\u4E0E\u4F19\u4F34\u8054\u7EDC\u3002\u636E\u8BF4\u8BB0\u53F7\u7684\u79CD\u7C7B\u6709\uFF15\uFF10\uFF10\u79CD\u4EE5\u4E0A\u3002",
  462: "\u4EBA\u4EEC\u8BA4\u4E3A\uFF0C\u5B83\u662F\u56E0\u4E3A\u53D7\u5230\u7279\u6B8A\u78C1\u573A\u7684\u5F71\u54CD\uFF0C\u8EAB\u4F53\u7684\u5206\u5B50\u6784\u9020\u53D1\u751F\u4E86\u53D8\u5316\uFF0C\u624D\u8FDB\u5316\u6210\u8FD9\u6837\u7684\u3002",
  463: "\u820C\u5934\u7684\u7075\u5DE7\u7A0B\u5EA6\u751A\u81F3\u4E0D\u8F93\u7ED9\u4EBA\u624B\uFF0C\u6CA1\u6709\u5B83\u505A\u4E0D\u5230\u7684\u4E8B\u3002\u76F8\u53CD\uFF0C\u624B\u6307\u5374\u76F8\u5F53\u7B28\u62D9\uFF0C",
  464: "\u7528\u62A4\u5177\u5F39\u5F00\u654C\u4EBA\u7684\u653B\u51FB\uFF0C\u5728\u5BF9\u624B\u754F\u7F29\u65F6\u7528\u81EA\u5DF1\u5F15\u4EE5\u4E3A\u50B2\u7684\u94BB\u5934\u8D2F\u7A7F\u5BF9\u65B9\u3002",
  465: "\u6816\u606F\u7684\u5730\u57DF\u8D8A\u662F\u6E29\u6696\uFF0C\u85E4\u8513\u751F\u957F\u5F97\u5C31\u8D8A\u5FEB\u3002\u85E4\u8513\u53D8\u957F\u540E\uFF0C\u5B83\u4F1A\u4EB2\u624B\u5C06\u5176\u626F\u65AD\u4F7F\u5176\u53D8\u77ED\u3002",
  466: "\u53D1\u7535\u91CF\u5728\u7535\u6C14\u5B9D\u53EF\u68A6\u5F53\u4E2D\u5C5E\u4E8E\u6700\u9AD8\u7EA7\u522B\u3002\u53EF\u4EE5\u4ECE\u5C3E\u5DF4\u5C16\u7AEF\u91CA\u653E\u9AD8\u538B\u7535\u6D41\u3002",
  467: "\u7531\u4E8E\u6816\u606F\u5728\u706B\u5C71\u53E3\uFF0C\u56E0\u6B64\u8EAB\u4F53\u9010\u6E10\u53D8\u5F97\u50CF\u706B\u5C71\u4E00\u6837\uFF0C\u8FD8\u957F\u7740\u7C7B\u4F3C\u5CA9\u6D46\u5E93\u7684\u5668\u5B98\u3002",
  468: "\u88AB\u79F0\u4E3A\u4F1A\u5E26\u6765\u6069\u60E0\u7684\u5B9D\u53EF\u68A6\uFF0C\u4ECE\u5F88\u4E45\u5F88\u4E45\u4EE5\u524D\u5F00\u59CB\uFF0C\u4EBA\u4EEC\u5C31\u89C6\u5B83\u4E3A\u5409\u7965\u4E4B\u7269\u3002",
  469: "\u8FDC\u53E4\u5DE8\u8713\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u52FE\u8713\u5B9D\u53EF\u68A6\u3002",
  470: "\u5C3E\u5DF4\u597D\u4F3C\u9510\u5229\u7684\u5200\u5203\uFF0C\u950B\u5229\u5F97\u65E0\u4E0E\u4F26\u6BD4\uFF0C\u8FDE\u5927\u6811\u90FD\u80FD\u4E00\u65A9\u4E3A\u4E8C\u3002",
  471: "\u51B0\u4F0A\u5E03\u91CA\u653E\u51FA\u7684\u51B7\u6C14\u80FD\u5236\u9020\u51FA\u7C89\u72B6\u7684\u96EA\u3002\u8FD9\u4F7F\u5B83\u53D7\u5230\u5404\u4E2A\u6ED1\u96EA\u573A\u7684\u70ED\u70C8\u6B22\u8FCE\u3002",
  472: "\u5929\u874E\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u7259\u874E\u5B9D\u53EF\u68A6\u3002",
  473: "\u5B83\u7684\u529B\u91CF\u5C31\u5982\u5916\u8868\u90A3\u6837\u5F3A\u5927\u3002\u5929\u6C14\u8D8A\u662F\u5BD2\u51B7\uFF0C\u5B83\u7684\u51B0\u7259\u5C31\u4F1A\u957F\u5F97\u8D8A\u7C97\u3001\u8D8A\u957F\u3001\u8D8A\u7ED3\u5B9E\u3002",
  474: "\u6709\u4EBA\u8BF4\u5B83\u662F\u901A\u8FC7\u8FFD\u52A0\u7A0B\u5E8F\u8FDB\u5316\u7684\uFF0C\u4F46\u5173\u4E8E\u5B83\u7684\u6539\u53D8\u662F\u5426\u771F\u662F\u8FDB\u5316\uFF0C\u5728\u5B66\u4F1A\u4E2D\u4E5F\u5B58\u5728\u7740\u610F\u89C1\u5206\u6B67\u3002",
  475: "\u80FD\u591F\u654F\u9510\u5730\u611F\u77E5\u5230\u5BFB\u6C42\u5E2E\u52A9\u7684\u611F\u60C5\uFF0C\u5E76\u4E14\u706B\u901F\u8D76\u53BB\u63F4\u52A9\u5BF9\u65B9\u3002",
  476: "\u4F7F\u7528\uFF13\u4E2A\u5C0F\u90E8\u4EF6\u83B7\u53D6\u98DF\u7269\uFF0C\u6216\u662F\u548C\u654C\u4EBA\u6218\u6597\u3002\u672C\u4F53\u57FA\u672C\u4E0A\u53EA\u8D1F\u8D23\u4E0B\u547D\u4EE4\u3002",
  477: "\u7528\u8179\u90E8\u7684\u5634\u5C06\u730E\u7269\u6574\u4E2A\u541E\u4E0B\u3002\u53EA\u4F1A\u5403\u6389\u5BF9\u65B9\u7684\u9B42\u9B44\uFF0C\u79BB\u53BB\u65F6\u4F1A\u628A\u8089\u4F53\u5410\u51FA\u6765\u3002",
  478: "\u4F1A\u5410\u51FA\u96F6\u4E0B\uFF15\uFF10\u5EA6\u7684\u51B7\u6C14\u51BB\u4F4F\u730E\u7269\uFF0C\u5E76\u628A\u5B83\u4EEC\u5E26\u56DE\u81EA\u5DF1\u7684\u5DE2\u7A74\uFF0C\u6574\u9F50\u5730\u6446\u6210\u4E00\u6392\u3002",
  479: "\u4F1A\u7528\u7531\u79BB\u5B50\u6784\u6210\u7684\u8EAB\u4F53\u6F5C\u5165\u5404\u79CD\u5404\u6837\u7684\u673A\u5668\u91CC\u3002\u6700\u559C\u6B22\u6076\u4F5C\u5267\u5413\u4EBA\u3002",
  480: "\u7531\u514B\u5E0C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u77E5\u8BC6\u5B9D\u53EF\u68A6\u3002",
  481: "\u827E\u59C6\u5229\u591A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u611F\u60C5\u5B9D\u53EF\u68A6\u3002",
  482: "\u4E9A\u514B\u8BFA\u59C6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u610F\u5FD7\u5B9D\u53EF\u68A6\u3002",
  483: "\u5E1D\u7259\u5362\u5361\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u65F6\u95F4\u5B9D\u53EF\u68A6\u3002",
  484: "\u5E15\u8DEF\u5947\u4E9A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u7A7A\u95F4\u5B9D\u53EF\u68A6\u3002",
  485: "\u5E2D\u591A\u84DD\u6069\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u706B\u5C71\u53E3\u5B9D\u53EF\u68A6\u3002",
  486: "\u636E\u8BF4\u5B83\u7528\u5404\u79CD\u5404\u6837\u7684\u6750\u6599\u5236\u4F5C\u4E86\u5B9D\u53EF\u68A6\u540E\uFF0C\u628A\u5927\u9646\u79FB\u52A8\u5230\u4E86\u73B0\u5728\u7684\u4F4D\u7F6E\u3002",
  487: "\u9A91\u62C9\u5E1D\u7EB3\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u53CD\u6297\u5B9D\u53EF\u68A6\u3002",
  488: "\u514B\u96F7\u8272\u5229\u4E9A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u65B0\u6708\u5B9D\u53EF\u68A6\u3002",
  489: "\u970F\u6B27\u7EB3\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6D77\u6D0B\u5B9D\u53EF\u68A6\u3002",
  490: "\u739B\u7EB3\u970F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u56DE\u6E38\u5B9D\u53EF\u68A6\u3002",
  491: "\u8FBE\u514B\u83B1\u4F0A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u6697\u9ED1\u5B9D\u53EF\u68A6\u3002",
  492: "\u8C22\u7C73\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u611F\u8C22\u5B9D\u53EF\u68A6\u3002",
  493: "\u963F\u5C14\u5B99\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u56DB\u4E16\u4EE3\u7684\u521B\u9020\u5B9D\u53EF\u68A6\u3002",
  494: "\u6BD4\u514B\u63D0\u5C3C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u80DC\u5229\u5B9D\u53EF\u68A6\u3002",
  495: "\u85E4\u85E4\u86C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u8349\u86C7\u5B9D\u53EF\u68A6\u3002",
  496: "\u9752\u85E4\u86C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u8349\u86C7\u5B9D\u53EF\u68A6\u3002",
  497: "\u541B\u4E3B\u86C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u7687\u5BB6\u5B9D\u53EF\u68A6\u3002",
  498: "\u6696\u6696\u732A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u706B\u732A\u5B9D\u53EF\u68A6\u3002",
  499: "\u7092\u7092\u732A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u706B\u732A\u5B9D\u53EF\u68A6\u3002",
  500: "\u708E\u6B66\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u5927\u706B\u732A\u5B9D\u53EF\u68A6\u3002",
  501: "\u6C34\u6C34\u736D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u6D77\u736D\u5B9D\u53EF\u68A6\u3002",
  502: "\u53CC\u5203\u4E38\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u4FEE\u884C\u5B9D\u53EF\u68A6\u3002",
  503: "\u5927\u5251\u9B3C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u5A01\u4E25\u5B9D\u53EF\u68A6\u3002",
  504: "\u63A2\u63A2\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u653E\u54E8\u5B9D\u53EF\u68A6\u3002",
  505: "\u6B65\u54E8\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u8B66\u6212\u5B9D\u53EF\u68A6\u3002",
  506: "\u6BD4\u666E\u901A\u7684\u5C0F\u5B69\u5B50\u8FD8\u8981\u806A\u660E\u8BB8\u591A\u3002\u5BF9\u4E8E\u5F97\u5230\u7684\u5173\u7231\u548C\u53D7\u5230\u7684\u4F24\u5BB3\u90FD\u4E0D\u4F1A\u5FD8\u6000\u3002",
  507: "\u8986\u76D6\u5728\u8EAB\u4E0A\u7684\u9ED1\u8272\u4F53\u6BDB\u65E2\u539A\u53C8\u6709\u5F39\u6027\uFF0C\u751A\u81F3\u80FD\u628A\u5C16\u9510\u7684\u7259\u9F7F\u4E5F\u53CD\u5F39\u56DE\u53BB\u3002",
  508: "\u4EE5\u81EA\u5DF1\u6C14\u6D3E\u7684\u80E1\u987B\u4E3A\u50B2\u3002\u636E\u8BF4\uFF0C\u6BCF\u53EA\u4E2A\u4F53\u5728\u65CF\u7FA4\u4E2D\u7684\u5730\u4F4D\uFF0C\u5C31\u662F\u6839\u636E\u80E1\u987B\u957F\u5EA6\u6765\u51B3\u5B9A\u7684\u3002",
  509: "\u4F1A\u7528\u53EF\u7231\u7684\u52A8\u4F5C\u8BA9\u5BF9\u624B\u653E\u4E0B\u6212\u5FC3\uFF0C\u8D81\u5BF9\u65B9\u9760\u8FC7\u6765\u65F6\u51B7\u4E0D\u9632\u5730\u7528\u722A\u5B50\u731B\u6293\uFF0C\u7136\u540E\u5F97\u610F\u5730\u5927\u7B11\u3002",
  510: "\u548C\u733E\u5927\u72D0\u4E89\u62A2\u5730\u76D8\u3002\u80FD\u591F\u6084\u65E0\u58F0\u606F\u5730\u4ECE\u80CC\u540E\u5077\u5077\u9760\u8FD1\u730E\u7269\u3002",
  511: "\u82B1\u6930\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u8349\u7334\u5B9D\u53EF\u68A6\u3002",
  512: "\u82B1\u6930\u733F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u523A\u7334\u5B9D\u53EF\u68A6\u3002",
  513: "\u7206\u9999\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u9AD8\u6E29\u5B9D\u53EF\u68A6\u3002",
  514: "\u7206\u9999\u733F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u706B\u82B1\u5B9D\u53EF\u68A6\u3002",
  515: "\u51B7\u6C34\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u6CFC\u6C34\u5B9D\u53EF\u68A6\u3002",
  516: "\u51B7\u6C34\u733F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u653E\u6C34\u5B9D\u53EF\u68A6\u3002",
  517: "\u5728\u5403\u6389\u68A6\u4E4B\u540E\u4F1A\u5410\u51FA\u70DF\u96FE\u3002\u5403\u4E86\u5FEB\u4E50\u7684\u68A6\u65F6\uFF0C\u70DF\u96FE\u662F\u7C89\u7EA2\u8272\u7684\uFF1B\u5982\u679C\u662F\u5669\u68A6\uFF0C\u70DF\u96FE\u5219\u662F\u9ED1\u7070\u8272\u7684\u3002",
  518: "\u603B\u662F\u5728\u6253\u778C\u7761\u505A\u68A6\u3002\u521A\u7761\u9192\u7684\u65F6\u5019\u4F1A\u95F9\u813E\u6C14\uFF0C\u6240\u4EE5\u6700\u597D\u522B\u53BB\u62DB\u60F9\u5B83\u3002",
  519: "\u867D\u7136\u65E2\u5065\u5FD8\u53C8\u4E0D\u592A\u806A\u660E\uFF0C\u56E0\u4E3A\u6027\u683C\u8BA4\u771F\u4E14\u5BB9\u6613\u4EB2\u8FD1\u4EBA\uFF0C\u6240\u4EE5\u53D7\u5230\u4E86\u8BB8\u591A\u8BAD\u7EC3\u5BB6\u7684\u559C\u7231\u3002",
  520: "\u5934\u8111\u806A\u660E\u800C\u4E14\u8BB0\u6027\u5F88\u597D\u3002\u4F3C\u4E4E\u6709\u8BB8\u591A\u5FEB\u9012\u5458\u5C06\u5B83\u9009\u4E3A\u81EA\u5DF1\u7684\u642D\u6863\u3002",
  521: "\u5934\u8111\u806A\u660E\uFF0C\u6240\u4EE5\u81EA\u5C0A\u5FC3\u4E5F\u5F3A\u3002\u5982\u679C\u80FD\u6210\u4E3A\u9AD8\u50B2\u96C9\u9E21\u7684\u8BAD\u7EC3\u5BB6\uFF0C\u6240\u6709\u4EBA\u90FD\u4F1A\u5BF9\u4F60\u522E\u76EE\u76F8\u770B\u3002",
  522: "\u6591\u6591\u9A6C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u5E26\u7535\u5B9D\u53EF\u68A6\u3002",
  523: "\u96F7\u7535\u6591\u9A6C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u96F7\u7535\u5B9D\u53EF\u68A6\u3002",
  524: "\u4F1A\u5BF9\u58F0\u97F3\u4EA7\u751F\u53CD\u5E94\u800C\u52A8\u8D77\u6765\u3002\u5728\u80FD\u91CF\u6838\u5FC3\u7684\u5F71\u54CD\u4E0B\uFF0C\u5B83\u6478\u8D77\u6765\u6696\u6696\u7684\u3002",
  525: "\u901A\u8FC7\u58F0\u97F3\u6765\u63A2\u6D4B\u56DB\u5468\u3002\u8981\u662F\u60F9\u5B83\u751F\u6C14\u4E86\uFF0C\u5B83\u4F1A\u8FDE\u8EAB\u4F53\u65B9\u5411\u4E5F\u4E0D\u8F6C\u5C31\u671D\u4F60\u8FFD\u6765\u3002",
  526: "\u5B83\u5C04\u51FA\u7684\u80FD\u91CF\u5F39\u5177\u6709\u53EF\u4EE5\u51FB\u98DE\u7FFB\u6597\u8F66\u7684\u7834\u574F\u529B\u3002\u4E0D\u8FC7\u53EA\u6709\u5728\u6674\u5929\u624D\u80FD\u5C04\u51FB\u3002",
  527: "\u4E00\u8FB9\u53D1\u51FA\u8D85\u97F3\u6CE2\uFF0C\u4E00\u8FB9\u98DE\u6765\u98DE\u53BB\u5BFB\u627E\u866B\u5B9D\u53EF\u68A6\u6765\u586B\u9971\u81EA\u5DF1\u7684\u809A\u5B50\u3002",
  528: "\u636E\u8BF4\u6709\u4E9B\u5730\u533A\u7684\u4EBA\u89C9\u5F97\u5B83\u9F3B\u5B50\u7684\u5F62\u72B6\u5F88\u5409\u5229\uFF0C\u800C\u628A\u5B83\u5F53\u6210\u5E78\u798F\u7684\u8C61\u5F81\u6765\u796D\u62DC\u3002",
  529: "\u4F1A\u7528\u722A\u5B50\u5728\u5730\u5E95\u6316\u6398\u524D\u8FDB\u3002\u4E00\u4E9B\u519C\u6C11\u56E0\u4E3A\u62C5\u5FC3\u5B83\u4F1A\u56E0\u6B64\u7CDF\u8E4B\u852C\u83DC\u800C\u8BA8\u538C\u5B83\u3002",
  530: "\u522B\u540D\u94BB\u5934\u738B\u3002\u5728\u5730\u5E95\u4E0B\u6316\u6398\u524D\u8FDB\u7684\u901F\u5EA6\u8FBE\u5230\u4E86\u6BCF\u5C0F\u65F6\uFF11\uFF15\uFF10\u516C\u91CC\u3002",
  531: "\u5FC3\u5730\u5584\u826F\u7684\u5B9D\u53EF\u68A6\u3002\u901A\u8FC7\u89E6\u89D2\u63A5\u89E6\uFF0C\u5C31\u80FD\u4E86\u89E3\u5BF9\u65B9\u7684\u5FC3\u60C5\u548C\u8EAB\u4F53\u72B6\u51B5\u3002",
  532: "\u5982\u679C\u642C\u8FD0\u5C0F\u5320\u53EF\u4EE5\u642C\u8D77\u81EA\u5DF1\u4F53\u91CD\uFF13\u500D\u5DE6\u53F3\u7684\u65B9\u6750\uFF0C\u5C31\u4EE3\u8868\u5B83\u8FDB\u5316\u7684\u65E5\u5B50\u8981\u5230\u4E86\u3002",
  533: "\u80FD\u591F\u7075\u5DE7\u5730\u64CD\u7EB5\u5DE5\u5B57\u94A2\u3002\u867D\u7136\u5BF9\u62C6\u9664\u5F97\u5FC3\u5E94\u624B\uFF0C\u4F46\u5374\u4E0D\u592A\u64C5\u957F\u7EC4\u88C5\u3002",
  534: "\u8981\u662F\u8BA4\u771F\u8D77\u6765\u5C31\u4F1A\u6254\u6389\u624B\u4E2D\u7684\u6DF7\u51DD\u571F\u67F1\uFF0C\u8D64\u624B\u7A7A\u62F3\u5730\u6251\u5411\u654C\u4EBA\u3002",
  535: "\u901A\u8FC7\u97F3\u6CE2\u6765\u8054\u7CFB\u4F19\u4F34\u3002\u4EBA\u7C7B\u548C\u5176\u4ED6\u5B9D\u53EF\u68A6\u90FD\u542C\u4E0D\u89C1\u5B83\u53D1\u51FA\u7684\u8B66\u544A\u58F0\u3002",
  536: "\u6709\u65F6\u4E5F\u4F1A\u53D1\u51FA\u60A6\u8033\u7684\u53EB\u58F0\u3002\u8EAB\u4E0A\u7A81\u8D77\u7269\u8D8A\u5927\u7684\u84DD\u87FE\u870D\u8D8A\u80FD\u5728\u66F4\u5E7F\u7684\u97F3\u57DF\u6765\u9E23\u53EB\u3002",
  537: "\u5728\u8001\u5E74\u4EBA\u4E4B\u95F4\u5E7F\u53D7\u6B22\u8FCE\u3002\u56E0\u4E3A\u4ED6\u4EEC\u89C9\u5F97\u5B83\u8EAB\u4E0A\u7684\u7624\u53D1\u51FA\u7684\u9707\u52A8\u62FF\u6765\u6309\u6469\u521A\u521A\u597D\u3002",
  538: "\uFF15\u53EA\u4E00\u7EC4\u4E00\u8D77\u52AA\u529B\u7EC3\u4E60\u3002\u5728\u7EC3\u4E60\u4E2D\u6389\u961F\u7684\u6295\u6454\u9B3C\u4F1A\u6254\u6389\u5E26\u5B50\u79BB\u5F00\u56E2\u961F\u3002",
  539: "\u4E0D\u65AD\u91CD\u590D\u7EC3\u4E60\u7684\u6253\u51FB\u9B3C\u6240\u4F7F\u51FA\u7684\u7A7A\u624B\u5288\u62E5\u6709\u8DB3\u4EE5\u5288\u5F00\u5927\u6D77\u7684\u7834\u574F\u529B\u3002",
  540: "\u866B\u5B9D\u5305\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u88C1\u7F1D\u5B9D\u53EF\u68A6\u3002",
  541: "\u5B9D\u5305\u8327\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u8DB3\u4E0D\u51FA\u53F6\u5B9D\u53EF\u68A6\u3002",
  542: "\u4FDD\u59C6\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u80B2\u513F\u5B9D\u53EF\u68A6\u3002",
  543: "\u7259\u9F7F\u4E0A\u6709\u5267\u6BD2\u3002\u4E00\u65E6\u53D1\u73B0\u770B\u4E0A\u53BB\u80FD\u5403\u7684\u730E\u7269\uFF0C\u5C31\u4F1A\u4E0D\u5047\u601D\u7D22\u5730\u6251\u4E0A\u53BB\u3002",
  544: "\u7528\u575A\u786C\u7684\u58F3\u548C\u5E26\u6BD2\u7684\u523A\u4FDD\u62A4\u81EA\u5DF1\u7684\u8EAB\u4F53\uFF0C\u79EF\u84C4\u8FDB\u5316\u6240\u9700\u7684\u80FD\u91CF\u3002",
  545: "\u4F1A\u548C\u711A\u7130\u86A3\u6FC0\u70C8\u5730\u4E89\u593A\u9886\u5730\u3002\u8F93\u6389\u7684\u90A3\u4E00\u65B9\u4F1A\u6210\u4E3A\u53E6\u4E00\u65B9\u7684\u730E\u7269\u3002",
  546: "\u5C06\u6728\u68C9\u7403\u548C\u767D\u84EC\u84EC\u7684\u68C9\u82B1\u6DF7\u5408\u540E\u7F16\u7EC7\u51FA\u7684\u5E03\u6599\u6781\u5176\u7CBE\u81F4\uFF0C\u56E0\u6B64\u5E38\u88AB\u9AD8\u7EA7\u54C1\u724C\u9009\u7528\u3002",
  547: "\u6BCF\u5F53\u6C90\u6D74\u9633\u5149\uFF0C\u8EAB\u4E0A\u7684\u68C9\u82B1\u5C31\u4F1A\u81A8\u80C0\u3002\u5982\u679C\u81A8\u80C0\u8FC7\u4E86\u5934\uFF0C\u5B83\u5C31\u4F1A\u628A\u68C9\u82B1\u626F\u5F00\u5230\u5904\u4E71\u6492\u3002",
  548: "\u53F6\u5B50\u7684\u989C\u8272\u8D8A\u6DF1\u5C31\u8D8A\u5065\u5EB7\u3002\u6709\u65F6\u4E5F\u4F1A\u5728\u88AB\u7CBE\u5FC3\u7167\u6599\u8FC7\u7684\u7530\u5730\u6216\u82B1\u575B\u91CC\u5B9A\u5C45\u4E0B\u6765\u3002",
  549: "\u7528\u5B83\u7684\u82B1\u6735\u5236\u6210\u7684\u7CBE\u6CB9\u867D\u6709\u7740\u6781\u81F4\u9999\u6C14\uFF0C\u4F46\u4EF7\u683C\u540C\u65F6\u4E5F\u8D35\u5F97\u4EE4\u4EBA\u5927\u8DCC\u773C\u955C\u3002",
  550: "\u4ECE\u524D\u4E5F\u66FE\u7ECF\u767B\u4E0A\u9910\u684C\u3002\u7EA2\u6761\u7EB9\u91CE\u86EE\u9C88\u9C7C\u7684\u8089\u8102\u80AA\u542B\u91CF\u9AD8\uFF0C\u9002\u5408\u5E74\u8F7B\u4EBA\u98DF\u7528\u3002",
  551: "\u4E2A\u5934\u867D\u5C0F\uFF0C\u8170\u817F\u5374\u5F88\u6709\u529B\u3002\u4F1A\u62E8\u5F00\u6C99\u5B50\uFF0C\u5728\u6C99\u6F20\u91CC\u72B9\u5982\u6E38\u6CF3\u822C\u5730\u81EA\u5728\u79FB\u52A8\u3002",
  552: "\u867D\u7136\u62E5\u6709\u80FD\u5728\u9ED1\u6697\u4E2D\u770B\u6E05\u4E8B\u7269\u7684\u7279\u6B8A\u53CC\u773C\uFF0C\u4F46\u7531\u4E8E\u6C99\u6F20\u7684\u591C\u665A\u5BD2\u51B7\uFF0C\u6240\u4EE5\u4E00\u822C\u4E0D\u600E\u4E48\u6D3B\u52A8\u3002",
  553: "\u867D\u7136\u51F6\u66B4\uFF0C\u4F46\u4E5F\u6709\u64C5\u957F\u5FCD\u8010\u7684\u4E00\u9762\u3002\u4E3A\u4E86\u6355\u83B7\u730E\u7269\uFF0C\u53EF\u4EE5\u5728\u6C99\u5B50\u91CC\u9759\u9759\u7B49\u4E0A\u597D\u51E0\u5929\u3002",
  554: "\u5728\u5B83\u7761\u89C9\u7684\u65F6\u5019\uFF0C\u65E0\u8BBA\u662F\u63A8\u662F\u62C9\uFF0C\u5B83\u90FD\u4E0D\u4F1A\u5012\u4E0B\u3002\u56E0\u4E3A\u8C61\u5F81\u7740\u5409\u5229\u800C\u5927\u53D7\u6B22\u8FCE\u3002",
  555: "\u4F53\u5185\u7684\u706B\u7130\u71C3\u5F97\u8D8A\u65FA\uFF0C\u529B\u91CF\u5C31\u8D8A\u5927\u3002\u706B\u7130\u7684\u6E29\u5EA6\u6709\u65F6\u751A\u81F3\u80FD\u8D85\u8FC7\uFF11\uFF14\uFF10\uFF10\u5EA6\u3002",
  556: "\u4E00\u5E74\u6563\u64AD\u4E00\u6B21\u79CD\u5B50\u3002\u82B1\u7684\u79CD\u5B50\u8425\u517B\u5341\u8DB3\uFF0C\u662F\u6C99\u6F20\u4E2D\u8D35\u91CD\u7684\u98DF\u7CAE\u3002",
  557: "\u5982\u679C\u627E\u4E0D\u5230\u5927\u5C0F\u5408\u9002\u7684\u77F3\u5934\u6765\u5F53\u6210\u81EA\u5DF1\u7684\u5BB6\uFF0C\u5B83\u4E5F\u4F1A\u4F4F\u5230\u6CB3\u9A6C\u517D\u7684\u6D1E\u91CC\u3002",
  558: "\u539A\u5B9E\u7684\u94B3\u5B50\u662F\u5B83\u6700\u5927\u7684\u6B66\u5668\u3002\u786C\u5EA6\u9AD8\u5230\u751A\u81F3\u80FD\u8BA9\u8D85\u7532\u72C2\u7280\u7684\u62A4\u5177\u88C2\u5F00\u3002",
  559: "\u7528\u7ED3\u5B9E\u7684\u76AE\u4FDD\u62A4\u8EAB\u4F53\u3002\u636E\u8BF4\u5728\u76AE\u4F38\u5C55\u5230\u6781\u9650\u65F6\uFF0C\u5B83\u5C31\u4F1A\u5F00\u59CB\u8FDB\u5316\u3002",
  560: "\u867D\u7136\u6027\u683C\u975E\u5E38\u7C97\u9C81\uFF0C\u4F46\u4E5F\u6709\u91CD\u89C6\u5BB6\u65CF\u3001\u4F19\u4F34\u548C\u9886\u5730\u7684\u53E6\u4E00\u9762\u3002",
  561: "\u4EBA\u4EEC\u5728\u8C61\u5F81\u9E1F\u98DE\u8FC7\u7684\u6C99\u6F20\u7684\u5730\u4E0B\u8C03\u67E5\uFF0C\u7ED3\u679C\u5728\u90A3\u91CC\u53D1\u73B0\u4E86\u7591\u4F3C\u53E4\u4EE3\u90FD\u5E02\u7684\u9057\u8FF9\u3002",
  562: "\u53E4\u4EE3\u4EBA\u7684\u7075\u9B42\u53D8\u6210\u4E86\u5B9D\u53EF\u68A6\u3002\u4E3A\u4E86\u5BFB\u627E\u8BA4\u5F97\u81EA\u5DF1\u957F\u76F8\u7684\u4EBA\u800C\u5728\u9057\u8FF9\u91CC\u5F98\u5F8A\u3002",
  563: "\u8FED\u5931\u68FA\u8C61\u5F81\u7740\u56FD\u738B\u7684\u8D22\u5BCC\uFF0C\u56E0\u6B64\u8BB8\u591A\u53E4\u5893\u91CC\u90FD\u6709\u5B83\u7684\u58C1\u753B\u3002",
  564: "\u7531\u5316\u77F3\u590D\u6D3B\u7684\u5B9D\u53EF\u68A6\u3002\u4EBA\u4EEC\u8BA4\u4E3A\u5B83\u662F\u5F88\u591A\u9F9F\u5B9D\u53EF\u68A6\u7684\u7956\u5148\u3002",
  565: "\u867D\u7136\u548C\u5728\u6C34\u4E2D\u76F8\u6BD4\u52A8\u4F5C\u4F1A\u53D8\u5F97\u8FDF\u7F13\uFF0C\u4F46\u662F\u4E3A\u4E86\u5BFB\u627E\u730E\u7269\u4E5F\u4F1A\u767B\u4E0A\u9646\u5730\u6D3B\u52A8\u3002",
  566: "\u88AB\u79F0\u4E3A\u9E1F\u5B9D\u53EF\u68A6\u7684\u7956\u5148\u3002\u6816\u606F\u5728\u6811\u4E0A\uFF0C\u4EE5\u6811\u679C\u548C\u866B\u5B9D\u53EF\u68A6\u4E3A\u98DF\u3002",
  567: "\u867D\u7136\u4E5F\u4F1A\u98DE\u884C\uFF0C\u4F46\u662F\u4F3C\u4E4E\u66F4\u64C5\u957F\u5728\u5730\u9762\u4E0A\u6355\u6349\u730E\u7269\u3002",
  568: "\u8BDE\u751F\u4E8E\u585E\u6EE1\u5783\u573E\u7684\u5783\u573E\u888B\u91CC\u3002\u5B83\u5634\u91CC\u55B7\u51FA\u7684\u6BD2\u6C14\u662F\u4F3D\u52D2\u5C14\u53CC\u5F39\u74E6\u65AF\u7684\u6700\u7231\u3002",
  569: "\u4ECE\u53F3\u81C2\u55B7\u51FA\u7684\u6BD2\u6DB2\u5341\u5206\u5371\u9669\uFF0C\u865A\u5F31\u7684\u751F\u7269\u53EA\u8981\u4E00\u6CBE\u5230\uFF0C\u7ACB\u523B\u5C31\u4F1A\u4E22\u6389\u6027\u547D\u3002",
  570: "\u4E3A\u4E86\u5BFB\u627E\u98DF\u7269\uFF0C\u6709\u65F6\u751A\u81F3\u4F1A\u5E7B\u5316\u6210\u4EBA\u7C7B\u51FA\u73B0\u5728\u57CE\u9547\u91CC\u3002\u591A\u6570\u60C5\u51B5\u4E0B\u4F1A\u5E7B\u5316\u6210\u5C0F\u5B69\u3002",
  571: "\u5B64\u72EC\u7684\u8BAD\u7EC3\u5BB6\u4F1A\u547D\u4EE4\u7D22\u7F57\u4E9A\u514B\u4E3A\u81EA\u5DF1\u5C55\u73B0\u5E7B\u50CF\uFF0C\u501F\u4EE5\u6392\u9063\u5B64\u8EAB\u4E00\u4EBA\u7684\u5BC2\u5BDE\u3002",
  572: "\u7528\u5C3E\u5DF4\u4E92\u76F8\u629A\u6478\u6765\u6253\u62DB\u547C\u3002\u5C3E\u5DF4\u7684\u6BDB\u6BD4\u8F83\u84EC\u677E\u7684\u90A3\u4E00\u65B9\u4F1A\u8868\u73B0\u5F97\u7A0D\u5FAE\u5A01\u98CE\u4E9B\u3002",
  573: "\u8986\u76D6\u7740\u7279\u522B\u6CB9\u8102\u7684\u6BDB\u53D1\u53EF\u4EE5\u6321\u4F4F\u653B\u51FB\u3002\u8FD9\u79CD\u6CB9\u4EE5\u9AD8\u4EF7\u5728\u5E02\u573A\u4E0A\u6D41\u901A\u3002",
  574: "\u54E5\u5FB7\u5B9D\u5B9D\u4F1A\u5728\u770B\u4F3C\u65E0\u4EBA\u7684\u5730\u65B9\u8F7B\u58F0\u5730\u53EB\u3002\u5B83\u597D\u50CF\u662F\u5728\u4E0E\u67D0\u79CD\u53EA\u6709\u5B83\u624D\u770B\u5F97\u89C1\u7684\u4E1C\u897F\u8BF4\u8BDD\u3002",
  575: "\u54E5\u5FB7\u5C0F\u7AE5\u7684\u7CBE\u795E\u529B\u91CF\u4F3C\u4E4E\u4F1A\u5728\u661F\u5149\u95EA\u8000\u7684\u591C\u665A\u8FBE\u5230\u6700\u9AD8\u70B9\u3002\u5B83\u4E0E\u5B87\u5B99\u7684\u5173\u7CFB\u81F3\u4ECA\u4E0D\u660E\u3002",
  576: "\u4ECE\u54E5\u5FB7\u5C0F\u59D0\u90A3\u91CC\u770B\u5230\u4E86\u81EA\u5DF1\u4E0B\u573A\u7684\u6076\u4EBA\u5728\u90A3\u4E4B\u540E\u4FBF\u9500\u58F0\u533F\u8FF9\u4E86\u3002",
  577: "\u8EAB\u4F53\u88AB\u7279\u6B8A\u7684\u6DB2\u4F53\u5305\u88F9\u7740\uFF0C\u8BB8\u591A\u4EBA\u56E0\u6B64\u8BA4\u4E3A\u5B83\u5373\u4F7F\u5728\u5B87\u5B99\u4E2D\u4E5F\u80FD\u5B58\u6D3B\u3002",
  578: "\u7531\u4E8E\u5B83\u4E00\u5206\u4E3A\u4E8C\u7684\u5927\u8111\u601D\u8003\u7684\u5185\u5BB9\u51E0\u4E4E\u5B8C\u5168\u4E0D\u540C\uFF0C\u5BFC\u81F4\u5B83\u7684\u884C\u52A8\u975E\u5E38\u96BE\u4EE5\u9884\u6D4B\u3002",
  579: "\u867D\u7136\u6709\u4EBA\u8BF4\u53EA\u8981\u559D\u6389\u5B83\u7279\u6B8A\u7684\u6DB2\u4F53\u5C31\u80FD\u5F97\u5230\u667A\u6167\uFF0C\u4F46\u5BF9\u4EBA\u9020\u7EC6\u80DE\u5375\u4EE5\u5916\u6765\u8BF4\uFF0C\u90A3\u5176\u5B9E\u662F\u5267\u6BD2\u3002",
  580: "\u9E2D\u5B9D\u5B9D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u6C34\u9E1F\u5B9D\u53EF\u68A6\u3002",
  581: "\u821E\u5929\u9E45\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u767D\u9E1F\u5B9D\u53EF\u68A6\u3002",
  582: "\u636E\u8BF4\u5B83\u662F\u4ECE\u51B0\u67F1\u4E2D\u8BDE\u751F\u7684\u3002\u4E3A\u4E86\u80FD\u8BA9\u81EA\u5DF1\u751F\u6D3B\u5F97\u66F4\u8212\u9002\uFF0C\u4F1A\u5410\u51FA\u96F6\u4E0B\uFF15\uFF10\u5EA6\u7684\u51B7\u6C14\u51BB\u4F4F\u56DB\u5468\u3002",
  583: "\u6027\u683C\u548C\u5584\uFF0C\u867D\u7136\u4F1A\u7528\u96F6\u4E0B\uFF11\uFF10\uFF10\u5EA6\u7684\u51B7\u6C14\u51BB\u4F4F\u654C\u4EBA\uFF0C\u4F46\u5E76\u4E0D\u4F1A\u4F24\u53CA\u5B83\u4EEC\u7684\u6027\u547D\u3002",
  584: "\u4F53\u6E29\u5728\u96F6\u4E0B\uFF16\u5EA6\u5DE6\u53F3\u3002\u636E\u8BF4\u662F\u7531\uFF12\u53EA\u591A\u591A\u51B0\u8D34\u5728\u4E00\u8D77\u800C\u8BDE\u751F\u7684\u3002",
  585: "\u56DB\u5B63\u9E7F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u5B63\u8282\u5B9D\u53EF\u68A6\u3002",
  586: "\u840C\u82BD\u9E7F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u5B63\u8282\u5B9D\u53EF\u68A6\u3002",
  587: "\u6700\u559C\u6B22\u751C\u751C\u7684\u6811\u679C\u3002\u6709\u65F6\u4E5F\u4F1A\u56E0\u4E3A\u5728\u8138\u988A\u7684\u888B\u5B50\u91CC\u56E4\u4E86\u592A\u591A\u98DF\u7269\u800C\u65E0\u6CD5\u597D\u597D\u98DE\u884C\u3002",
  588: "\u7528\u5634\u91CC\u5410\u51FA\u7684\u6DB2\u4F53\u6765\u6EB6\u5316\u5C0F\u5634\u8717\u7684\u58F3\uFF0C\u53EA\u4F1A\u53BB\u5403\u91CC\u9762\u7684\u8EAB\u4F53\u3002",
  589: "\u4F1A\u4E3E\u8D77\u957F\u77DB\u7A81\u51FB\u654C\u4EBA\u3002\u6709\u4E00\u5E45\u540D\u753B\u63CF\u7ED8\u7740\u5B83\u548C\u8471\u6E38\u5175\u51B3\u6597\u7684\u573A\u666F\u3002",
  590: "\u4ECE\u53CC\u624B\u55B7\u51FA\u7684\u5B62\u5B50\u867D\u7136\u542B\u6709\u5267\u6BD2\uFF0C\u4F46\u636E\u8BF4\u5F7B\u5E95\u5E72\u71E5\u540E\u53EF\u4EE5\u7528\u4F5C\u6CBB\u7597\u80A0\u80C3\u7684\u836F\u3002",
  591: "\u5E73\u5E38\u4E00\u822C\u4E0D\u592A\u52A8\u3002\u53EA\u662F\u4E00\u52A8\u4E0D\u52A8\u5730\u5F85\u5728\u6389\u843D\u4E8E\u5730\u9762\u7684\u7CBE\u7075\u7403\u65C1\u8FB9\u3002",
  592: "\u636E\u6D41\u4F20\u81F3\u4ECA\u7684\u4F20\u8BF4\u91CC\u6240\u8FF0\uFF0C\u5B83\u662F\u7531\u6C89\u6CA1\u5230\u6D77\u5E95\u7684\u53E4\u4EE3\u90FD\u5E02\u7684\u5C45\u6C11\u53D8\u6210\u7684\u5B9D\u53EF\u68A6\u3002",
  593: "\u6BCF\u5230\u6EE1\u6708\u65F6\uFF0C\u80D6\u561F\u561F\u4F1A\u6210\u7FA4\u7ED3\u961F\u5730\u6765\u5230\u6D77\u9762\u4E0A\u3002\u8FD9\u4E48\u505A\u662F\u4E3A\u4E86\u7B49\u5F85\u730E\u7269\u4E0A\u95E8\u3002",
  594: "\u4E4B\u6240\u4EE5\u4F1A\u6551\u52A9\u4F53\u5F31\u7684\u5B9D\u53EF\u68A6\uFF0C\u597D\u50CF\u662F\u56E0\u4E3A\u76EF\u4E0A\u5B83\u4EEC\u7684\u5B9D\u53EF\u68A6\u4E5F\u4F1A\u653B\u51FB\u5B83\u81EA\u5DF1\u3002",
  595: "\u4F1A\u9644\u5728\u5176\u4ED6\u5B9D\u53EF\u68A6\u8EAB\u4E0A\u5438\u53D6\u9759\u7535\u3002\u7ECF\u5E38\u4F1A\u628A\u81EA\u5DF1\u8D34\u5728\u6765\u7535\u6C6A\u7684\u5C41\u80A1\u4E0A\u3002",
  596: "\u4E3A\u4E86\u6355\u6349\u4E0D\u592A\u4F1A\u98DE\u7684\u5E7C\u9E1F\uFF0C\u4F1A\u5728\u9E1F\u5B9D\u53EF\u68A6\u7684\u5DE2\u7A74\u9644\u8FD1\u7528\u5E26\u7535\u7684\u4E1D\u8BBE\u4E0B\u9677\u9631\u3002",
  597: "\u504F\u7231\u957F\u7740\u9752\u82D4\u7684\u6D1E\u7A9F\u3002\u9752\u82D4\u4E2D\u6240\u542B\u7684\u9176\u80FD\u4F7F\u5B83\u7684\u5C16\u523A\u6210\u957F\u5F97\u53C8\u5927\u53C8\u7ED3\u5B9E\u3002",
  598: "\u62E5\u6709\u6BD4\u94A2\u94C1\u8FD8\u575A\u786C\u7684\u5C16\u523A\u3002\u4F1A\u5229\u7528\u89E6\u624B\u4E0A\u7684\u5C16\u523A\u6500\u9644\u5728\u5CA9\u58C1\u4E0A\u79FB\u52A8\u3002",
  599: "\uFF12\u4E2A\u8EAB\u4F53\u6BD4\u53CC\u80DE\u80CE\u8FD8\u8981\u4EB2\u8FD1\u3002\u8981\u662F\u6362\u6210\u522B\u7684\u9F7F\u8F6E\u513F\u3002\u5C31\u6CA1\u6709\u529E\u6CD5\u597D\u597D\u54AC\u5408\u3002",
  600: "\u88AB\u8BA4\u4E3A\u662F\u5DE5\u4E1A\u6280\u672F\u7684\u8C61\u5F81\u3002\u6709\u8BB8\u591A\u4F3D\u52D2\u5C14\u5F53\u5730\u7684\u516C\u53F8\u9009\u62E9\u5B83\u4F5C\u4E3A\u4F01\u4E1A\u7684\u6807\u5FD7\u3002",
  601: "\u8BA9\uFF13\u4E2A\u9F7F\u8F6E\u9AD8\u901F\u65CB\u8F6C\u3002\u65B0\u589E\u51FA\u6765\u7684\u90A3\u4E2A\u5E26\u7740\u5C16\u523A\u7684\u9F7F\u8F6E\u5E76\u4E0D\u662F\u751F\u7269\u3002",
  602: "\u9EBB\u9EBB\u5C0F\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u7535\u9C7C\u5B9D\u53EF\u68A6\u3002",
  603: "\u9EBB\u9EBB\u9CD7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u7535\u9C7C\u5B9D\u53EF\u68A6\u3002",
  604: "\u9EBB\u9EBB\u9CD7\u9C7C\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u7535\u9C7C\u5B9D\u53EF\u68A6\u3002",
  605: "\u5728\u5927\u7EA6\uFF15\uFF10\u5E74\u524D\u88AB\u53D1\u73B0\u7684\u5B9D\u53EF\u68A6\u3002\u4F1A\u7528\u53C8\u5927\u53C8\u53D1\u8FBE\u7684\u5927\u8111\u64CD\u7EB5\u7CBE\u795E\u529B\u91CF\u3002",
  606: "\u80FD\u63A7\u5236\u5BF9\u65B9\u7684\u8BB0\u5FC6\u3002\u7ECF\u5E38\u6709\u4EBA\u770B\u5230\u5B83\u5728\u9EA6\u7530\u7684\u4E0A\u65B9\u5F98\u5F8A\u3002",
  607: "\u5438\u53D6\u5230\u7684\u7075\u9B42\u8D8A\u5E74\u8F7B\uFF0C\u5934\u4E0A\u7684\u70DB\u5149\u5C31\u4F1A\u71C3\u70E7\u5F97\u8D8A\u65FA\u8D8A\u8BE1\u5F02\u3002",
  608: "\u4F2A\u88C5\u6210\u706F\u7684\u6837\u5B50\u85CF\u8EAB\u5728\u57CE\u9547\u91CC\u3002\u4E00\u65E6\u53D1\u73B0\u4E86\u4E34\u8FD1\u6B7B\u671F\u7684\u4EBA\uFF0C\u4FBF\u4F1A\u6084\u6084\u5730\u8DDF\u5728\u540E\u9762\u3002",
  609: "\u636E\u8BF4\u5728\u7528\u6C34\u6676\u706F\u706B\u7075\u6765\u5145\u5F53\u7167\u660E\u8BBE\u5907\u7684\u623F\u5B50\u91CC\uFF0C\u4E27\u4E8B\u4F1A\u63A5\u8FDE\u4E0D\u65AD\u3002",
  610: "\u4F1A\u548C\u4F19\u4F34\u4EEC\u4E00\u8D77\u4E92\u649E\u7259\u9F7F\u6765\u73A9\u3002\u6298\u65AD\u7684\u7259\u9F7F\u4F1A\u9A6C\u4E0A\u957F\u51FA\u6765\uFF0C\u6240\u4EE5\u4E1D\u6BEB\u90FD\u4E0D\u4F1A\u53BB\u5728\u610F\u3002",
  611: "\u76AE\u80A4\u50CF\u76D4\u7532\u4E00\u6837\u575A\u786C\u3002\u975E\u5E38\u64C5\u957F\u5728\u649E\u51FB\u7684\u540C\u65F6\u7528\u7259\u9F7F\u731B\u523A\u7684\u6218\u6CD5\u3002",
  612: "\u6027\u683C\u6E29\u548C\uFF0C\u4F46\u751F\u8D77\u6C14\u6765\u975E\u5E38\u6050\u6016\u3002\u4F1A\u7528\u81EA\u5DF1\u90A3\u5F15\u4EE5\u4E3A\u50B2\uFF0C\u53EF\u4EE5\u524A\u94C1\u5982\u6CE5\u7684\u7259\u9F7F\u653B\u51FB\u654C\u4EBA\u3002",
  613: "\u4F7F\u51FA\u62DB\u5F0F\u524D\u4F1A\u5148\u5012\u5438\u9F3B\u6D95\u3002\u9F3B\u6D95\u91CC\u6240\u542B\u6709\u7684\u5F3A\u70C8\u51B7\u6C14\u662F\u51B0\u5C5E\u6027\u62DB\u5F0F\u7684\u80FD\u91CF\u6765\u6E90\u3002",
  614: "\u5728\u51B0\u51B7\u7684\u5927\u6D77\u91CC\u7CBE\u529B\u5341\u8DB3\u5730\u6E38\u6CF3\u3002\u611F\u5230\u75B2\u52B3\u7684\u65F6\u5019\u4F1A\u5410\u51FA\u6C14\u606F\u51BB\u7ED3\u6D77\u6C34\uFF0C\u5728\u51B0\u9762\u4E0A\u4F11\u606F\u3002",
  615: "\u5929\u6C14\u4E00\u70ED\u5C31\u4F1A\u5316\u4E3A\u6C34\u84B8\u6C14\u3002\u5230\u4E86\u590F\u5929\u51E0\u4E4E\u5230\u5904\u90FD\u770B\u4E0D\u5230\u5B83\u7684\u8E2A\u5F71\u3002",
  616: "\u6709\u7740\u4F1A\u5BF9\u7535\u80FD\u4EA7\u751F\u53CD\u5E94\u7684\u5947\u5F02\u4F53\u8D28\u3002\u4E0D\u77E5\u4E3A\u4F55\uFF0C\u548C\u76D6\u76D6\u866B\u5F85\u5728\u4E00\u8D77\u5C31\u4F1A\u8FDB\u5316\u3002",
  617: "\u8131\u58F3\u540E\u53D8\u5F97\u66F4\u8F7B\u5DE7\u4E86\u3002\u4E3A\u4E86\u9632\u6B62\u5E72\u71E5\uFF0C\u4F1A\u5C06\u5E26\u72B6\u7684\u7C98\u819C\u88F9\u5728\u8EAB\u4E0A\u3002",
  618: "\u5F53\u4ECE\u8EAB\u4E0A\u7684\u9EC4\u8272\u6591\u7EB9\u91CC\u91CA\u653E\u51FA\u5F3A\u5927\u7535\u6D41\u65F6\uFF0C\u5B83\u4F1A\u83AB\u540D\u5730\u9732\u51FA\u5FAE\u7B11\u3002",
  619: "\u4E2A\u5934\u867D\u5C0F\u813E\u6C14\u5374\u5F88\u66B4\u8E81\u3002\u9762\u5BF9\u758F\u5FFD\u5927\u610F\u63A5\u8FD1\u81EA\u5DF1\u7684\u5BF9\u624B\uFF0C\u4F1A\u65BD\u5C55\u51FA\u534E\u4E3D\u7684\u8FDE\u51FB\u3002",
  620: "\u4EE5\u8FC5\u96F7\u4E0D\u53CA\u63A9\u8033\u7684\u901F\u5EA6\u4F7F\u51FA\u8E22\u51FB\uFF0C\u5373\u4F7F\u662F\u5DE8\u5927\u7684\u5CA9\u77F3\u4E5F\u80FD\u51FB\u5F97\u7C89\u788E\u3002",
  621: "\u6027\u60C5\u51F6\u66B4\u800C\u72E1\u733E\u3002\u4F1A\u628A\u5176\u4ED6\u5B9D\u53EF\u68A6\u6316\u51FA\u7684\u5DE2\u7A74\u62A2\u6765\u5F53\u505A\u81EA\u5DF1\u7684\u4F4F\u5904\u3002",
  622: "\u7528\u9ECF\u571F\u5236\u6210\u7684\u5B9D\u53EF\u68A6\u3002\u5373\u4F7F\u73B0\u5728\u4E5F\u4E00\u76F4\u9075\u5FAA\u7740\u6570\u5343\u5E74\u524D\u4E3B\u4EBA\u7684\u547D\u4EE4\u3002",
  623: "\u867D\u7136\u6709\u4EBA\u8BA4\u4E3A\u5B83\u4F53\u5185\u6709\u7740\u751F\u6210\u80FD\u91CF\u7684\u6C38\u52A8\u673A\uFF0C\u4F46\u81F3\u4ECA\u4ECD\u672A\u5F97\u5230\u8BC1\u5B9E\u3002",
  624: "\u4EE5\u5288\u65A9\u53F8\u4EE4\u4E3A\u9996\u9886\u7EC4\u6210\u65CF\u7FA4\u3002\u76EE\u6807\u662F\u6709\u671D\u4E00\u65E5\u80FD\u7EDF\u9886\u540C\u7C7B\uFF0C\u6240\u4EE5\u6BCF\u5929\u90FD\u5728\u4E0D\u61C8\u5730\u953B\u70BC\u3002",
  625: "\u4E3A\u4E86\u62A2\u5360\u80FD\u627E\u5230\u78E8\u5200\u77F3\u7684\u5730\u65B9\uFF0C\u548C\u65A7\u7259\u9F99\u5C55\u5F00\u4E86\u6FC0\u70C8\u7684\u6597\u4E89\u3002",
  626: "\u4F1A\u4EE5\u7EA6\uFF12\uFF10\u53EA\u7684\u89C4\u6A21\u7FA4\u5C45\u3002\u4E0D\u77E5\u4E3A\u4F55\uFF0C\u80CC\u53DB\u4E86\u65CF\u7FA4\u7684\u7206\u70B8\u5934\u6C34\u725B\u8111\u888B\u4E0A\u7684\u6BDB\u4F1A\u8131\u843D\u3002",
  627: "\u63E1\u529B\u5F3A\uFF0C\u80FD\u628A\u575A\u786C\u7684\u6811\u679C\u5F04\u5F97\u7C89\u788E\u3002\u6027\u6025\u7231\u5435\u67B6\uFF0C\u65E0\u8BBA\u5BF9\u8C01\u90FD\u4F1A\u6311\u8D77\u6218\u6597\u3002",
  628: "\u6027\u683C\u7C97\u66B4\u3001\u8840\u6C14\u65B9\u521A\uFF0C\u56E0\u6B64\u88AB\u94A2\u94E0\u9E26\u593A\u8D70\u4E86\u4F3D\u52D2\u5C14\u8FD0\u9001\u5458\u7684\u5730\u4F4D\u3002",
  629: "\u7531\u4E8E\u5F88\u5FEB\u5C31\u4F1A\u957F\u5927\uFF0C\u5C41\u80A1\u4E0A\u7684\u9AB8\u9AA8\u4F1A\u63A5\u7740\u4F20\u7ED9\u5DE2\u91CC\u66F4\u5C0F\u7684\u79C3\u9E70\u4E2B\u5934\u7528\u3002",
  630: "\u628A\u6361\u6765\u7684\u9AA8\u5934\u88C5\u9970\u5728\u8EAB\u4E0A\u3002\u5728\u9AA8\u5934\u5F62\u72B6\u8FD9\u65B9\u9762\u4F3C\u4E4E\u4E5F\u662F\u6709\u6D41\u884C\u8D8B\u52BF\u7684\u3002",
  631: "\u5C06\u706B\u7130\u5F53\u6210\u820C\u5934\u6765\u4F7F\u7528\u3002\u4F1A\u4E00\u70B9\u4E00\u70B9\u5730\u7194\u5316\u94C1\u8681\u575A\u786C\u7684\u5916\u9AA8\u9ABC\uFF0C\u7136\u540E\u628A\u5B83\u5403\u6389\u3002",
  632: "\u5DE8\u5927\u7684\u989A\u90E8\u80FD\u54AC\u788E\u5CA9\u77F3\u3002\u4E3A\u4E86\u4E0D\u8BA9\u6C99\u87BA\u87D2\u628A\u86CB\u62A2\u8D70\uFF0C\u4F1A\u548C\u5176\u4ED6\u540C\u7C7B\u4E00\u8D77\u5E76\u80A9\u6218\u6597\u3002",
  633: "\u56E0\u4E3A\u773C\u775B\u770B\u4E0D\u89C1\uFF0C\u6240\u4EE5\u4F1A\u53C8\u649E\u53C8\u54AC\uFF0C\u6765\u5224\u65AD\u56DB\u5468\u7684\u72B6\u51B5\u3002",
  634: "\uFF12\u4E2A\u5934\u4F1A\u4E89\u62A2\u540C\u4E00\u4E2A\u98DF\u7269\u3002\u660E\u660E\u6CA1\u6709\u53BB\u548C\u522B\u4EBA\u6218\u6597\uFF0C\u5374\u603B\u662F\u904D\u4F53\u9CDE\u4F24\u3002",
  635: "\uFF13\u4E2A\u5934\u4F1A\u8F6E\u6D41\u53BB\u54AC\u654C\u4EBA\u3002\u5728\u5BF9\u65B9\u5012\u4E0B\u4E4B\u524D\uFF0C\u7EDD\u5BF9\u4E0D\u4F1A\u505C\u6B62\u653B\u51FB\u3002",
  636: "\u5168\u8EAB\u90FD\u76F8\u5F53\u6E29\u6696\u3002\u4F1A\u4ECE\u89D2\u7684\u5C16\u7AEF\u55B7\u51FA\u706B\u7130\uFF0C\u501F\u6B64\u5A01\u5413\u5929\u654C\u6216\u730E\u7269\u3002",
  637: "\u4ECE\u718A\u718A\u71C3\u70E7\u7684\u706B\u7130\u4E4B\u8327\u4E2D\u8BDE\u751F\u3002\u5728\u53E4\u4EE3\u7684\u58C1\u753B\u4E0A\u88AB\u63CF\u7ED8\u4E3A\u706B\u4E4B\u795E\u3002",
  638: "\u751F\u6765\u5C31\u5177\u6709\u9886\u5BFC\u98CE\u8303\u3002\u5373\u4F7F\u662F\u6027\u683C\u72C2\u66B4\u7684\u5B9D\u53EF\u68A6\uFF0C\u5728\u52FE\u5E15\u8DEF\u7FC1\u9762\u524D\u4E5F\u4F1A\u53D8\u5F97\u6E29\u987A\u3002",
  639: "\u4EE3\u62C9\u57FA\u7FC1\u4E3A\u4FDD\u62A4\u5B9D\u53EF\u68A6\u800C\u4E0E\u4EBA\u7C7B\u4F5C\u6218\u7684\u4F20\u8BF4\u5728\u5408\u4F17\u5730\u533A\u5E7F\u4E3A\u6D41\u4F20\u3002",
  640: "\u4EE5\u654F\u6377\u7684\u8EAB\u624B\u50CF\u65CB\u98CE\u4E00\u822C\u5C06\u654C\u4EBA\u73A9\u5F04\u4E8E\u80A1\u638C\u4E4B\u4E2D\uFF0C\u4F1A\u7528\u950B\u5229\u7684\u89D2\u6BEB\u4E0D\u7559\u60C5\u5730\u5207\u65A9\u5BF9\u624B\u3002",
  641: "\u9F99\u5377\u4E91\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u65CB\u98CE\u5B9D\u53EF\u68A6\u3002",
  642: "\u96F7\u7535\u4E91\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u96F7\u51FB\u5B9D\u53EF\u68A6\u3002",
  643: "\u5728\u795E\u8BDD\u7684\u53D9\u8FF0\u91CC\uFF0C\u5982\u679C\u4EBA\u7C7B\u8511\u89C6\u771F\u5B9E\u3001\u653E\u7EB5\u6B32\u671B\uFF0C\u5B83\u5C31\u4F1A\u7528\u706B\u7130\u70E7\u5C3D\u4ED6\u4EEC\u7684\u738B\u56FD\u3002",
  644: "\u5728\u795E\u8BDD\u7684\u63CF\u8FF0\u91CC\uFF0C\u5982\u679C\u4EBA\u7C7B\u5931\u53BB\u4E86\u6B63\u4E49\u4E4B\u5FC3\uFF0C\u5B83\u5C31\u4F1A\u7528\u72C2\u66B4\u7684\u96F7\u7535\u6BC1\u706D\u4ED6\u4EEC\u7684\u738B\u56FD\u3002",
  645: "\u571F\u5730\u4E91\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u4E30\u9976\u5B9D\u53EF\u68A6\u3002",
  646: "\u4E3A\u4E86\u7A33\u5B9A\u7EC6\u80DE\u7EC4\u7EC7\uFF0C\u5B83\u4F3C\u4E4E\u7528\u81EA\u5DF1\u5236\u9020\u51FA\u7684\u51B7\u6C14\u51B0\u51BB\u7740\u8EAB\u4F53\u3002",
  647: "\u636E\u8BF4\u5F53\u5B83\u633A\u8FC7\u4E86\u8270\u96BE\u7684\u6218\u6597\uFF0C\u989D\u5934\u4E0A\u7684\u89D2\u5C31\u80FD\u5F97\u5230\u953B\u70BC\uFF0C\u4ECE\u800C\u6FC0\u53D1\u51FA\u81EA\u5DF1\u771F\u6B63\u7684\u529B\u91CF\u3002",
  648: "\u7F8E\u6D1B\u8036\u5854\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u65CB\u5F8B\u5B9D\u53EF\u68A6\u3002",
  649: "\u76D6\u8BFA\u8D5B\u514B\u7279\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E94\u4E16\u4EE3\u7684\u53E4\u751F\u4EE3\u5B9D\u53EF\u68A6\u3002",
  650: "\u54C8\u529B\u6817\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u523A\u6817\u5B9D\u53EF\u68A6\u3002",
  651: "\u80D6\u80D6\u54C8\u529B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u523A\u94E0\u5B9D\u53EF\u68A6\u3002",
  652: "\u5E03\u91CC\u5361\u9686\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u523A\u94E0\u5B9D\u53EF\u68A6\u3002",
  653: "\u706B\u72D0\u72F8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u72D0\u72F8\u5B9D\u53EF\u68A6\u3002",
  654: "\u957F\u5C3E\u706B\u72D0\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u72D0\u72F8\u5B9D\u53EF\u68A6\u3002",
  655: "\u5996\u706B\u7EA2\u72D0\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u72D0\u72F8\u5B9D\u53EF\u68A6\u3002",
  656: "\u5471\u5471\u6CE1\u86D9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u6CE1\u86D9\u5B9D\u53EF\u68A6\u3002",
  657: "\u5471\u5934\u86D9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u6CE1\u86D9\u5B9D\u53EF\u68A6\u3002",
  658: "\u7532\u8D3A\u5FCD\u86D9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u5FCD\u8005\u5B9D\u53EF\u68A6\u3002",
  659: "\u5BF9\u5371\u9669\u5F88\u654F\u611F\u3002\u53EA\u8981\u542C\u5230\u94A2\u94E0\u9E26\u62CD\u6253\u7FC5\u8180\u7684\u58F0\u97F3\uFF0C\u5C31\u4F1A\u9A6C\u4E0A\u6316\u6D1E\u94BB\u8FDB\u5730\u4E0B\u85CF\u8EAB\u3002",
  660: "\u809A\u5B50\u4E0A\u7684\u4F53\u6BDB\u4FDD\u6E29\u6027\u80FD\u4F18\u79C0\u3002\u5728\u8FC7\u53BB\uFF0C\u4EBA\u4EEC\u4F1A\u7528\u5B83\u7684\u843D\u6BDB\u6765\u5236\u4F5C\u4FDD\u6696\u670D\u88C5\u3002",
  661: "\u4E00\u65E6\u5174\u594B\u4F53\u6E29\u5C31\u4F1A\u6025\u5267\u4E0A\u5347\u3002\u8D64\u624B\u53BB\u6478\u751A\u81F3\u6709\u53EF\u80FD\u4F1A\u88AB\u707C\u4F24\u3002",
  662: "\u9886\u5730\u610F\u8BC6\u5F88\u5F3A\uFF0C\u6027\u683C\u597D\u6218\u3002\u706B\u7BAD\u96C0\u5F7C\u6B64\u4E4B\u95F4\u4F1A\u4E3A\u4E86\u89C5\u98DF\u7684\u5730\u65B9\u53D1\u751F\u4E89\u6597\u3002",
  663: "\u4F1A\u4EE5\uFF15\uFF10\uFF10\u516C\u91CC\u7684\u65F6\u901F\u8FDB\u884C\u7A81\u51FB\u3002\u4E0D\u7ED9\u730E\u7269\u7559\u4E0B\u9003\u8DD1\u7684\u673A\u4F1A\uFF0C\u76F4\u63A5\u4EE5\u731B\u70C8\u7684\u8E22\u51FB\u5C06\u5176\u89E3\u51B3\u3002",
  664: "\u7C89\u8776\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u55B7\u7C89\u5B9D\u53EF\u68A6\u3002",
  665: "\u7C89\u8776\u86F9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u55B7\u7C89\u5B9D\u53EF\u68A6\u3002",
  666: "\u5F69\u7C89\u8776\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u9CDE\u7C89\u5B9D\u53EF\u68A6\u3002",
  667: "\u8840\u6C14\u65B9\u521A\u4E14\u597D\u5947\u5FC3\u65FA\u76DB\u3002\u5982\u679C\u751F\u6C14\u6216\u662F\u5F00\u59CB\u6218\u6597\uFF0C\u77ED\u77ED\u7684\u9B03\u6BDB\u5C31\u4F1A\u53D8\u70ED\u3002",
  668: "\u4F1A\u5410\u51FA\u6444\u6C0F\uFF16\uFF10\uFF10\uFF10\u5EA6\u7684\u6C14\u606F\uFF0C\u4F46\u4E0D\u4F1A\u7528\u4E8E\u730E\u7269\u3002\u56E0\u4E3A\u66F4\u559C\u6B22\u5403\u751F\u7684\u8089\u3002",
  669: "\u5934\u4E0A\u7684\u51A0\u662F\u6536\u96C6\u82B1\u7C89\u505A\u6210\u7684\u3002\u8574\u85CF\u7740\u6CBB\u6108\u7684\u6548\u679C\u3002",
  670: "\u628A\u81EA\u5DF1\u7684\u529B\u91CF\u7ED9\u82B1\uFF0C\u7528\u5FC3\u5730\u7167\u6599\u3002\u7EDD\u4E0D\u539F\u8C05\u90A3\u4E9B\u7834\u574F\u82B1\u575B\u8005\u3002",
  671: "\u62E5\u6709\u51E0\u767E\u5E74\u7684\u5BFF\u547D\u3002\u636E\u8BF4\u4F1A\u7EC8\u5176\u4E00\u751F\u4E0D\u65AD\u5730\u5B88\u62A4\u7740\u5EAD\u56ED\u3002",
  672: "\u5750\u9A91\u5C0F\u7F8A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u5750\u9A91\u5B9D\u53EF\u68A6\u3002",
  673: "\u5750\u9A91\u5C71\u7F8A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u5750\u9A91\u5B9D\u53EF\u68A6\u3002",
  674: "\u4E3A\u4E86\u4E0D\u88AB\u5C0F\u770B\u800C\u4E00\u76F4\u77AA\u7740\u5BF9\u624B\uFF0C\u7136\u800C\u7EF7\u7D27\u7684\u795E\u7ECF\u4E00\u65E6\u7A0D\u6709\u653E\u677E\uFF0C\u5B83\u5C31\u4F1A\u5728\u65E0\u610F\u4E2D\u9732\u51FA\u7B11\u8138\u3002",
  675: "\u901A\u8FC7\u53F6\u5B50\u6765\u6D1E\u6089\u654C\u4EBA\u7684\u52A8\u5411\u3002\u53EA\u8981\u4F7F\u51FA\u4E00\u8BB0\u62F3\u51FB\u5C31\u80FD\u8BA9\u5927\u578B\u7FFB\u6597\u8F66\u53D8\u6210\u5E9F\u94C1\u3002",
  676: "\u5982\u679C\u7F6E\u4E4B\u4E0D\u7406\uFF0C\u4F53\u6BDB\u4F1A\u4E0D\u65AD\u5730\u957F\u957F\uFF0C\u4F46\u53EA\u5141\u8BB8\u4FE1\u8D56\u7684\u4EBA\u4FEE\u526A\u3002",
  677: "\u867D\u7136\u62E5\u6709\u53EF\u4EE5\u5F39\u98DE\u804C\u4E1A\u6454\u89D2\u624B\u7684\u7CBE\u795E\u529B\u91CF\uFF0C\u5374\u56E0\u65E0\u6CD5\u597D\u597D\u63A7\u5236\u800C\u611F\u5230\u70E6\u607C\u3002",
  678: "\u96C4\u6027\u7684\u9632\u536B\u672C\u80FD\u5F88\u5F3A\uFF0C\u5728\u4FDD\u62A4\u81EA\u5DF1\u548C\u4F19\u4F34\u65F6\u80FD\u53D1\u6325\u6700\u5927\u7684\u5A01\u529B\u3002",
  679: "\u72EC\u5251\u9798\u5251\u683C\u4E0A\u7684\u84DD\u8272\u773C\u73E0\u662F\u5B83\u7684\u672C\u4F53\u3002\u4F1A\u7528\u9648\u65E7\u7684\u5E03\u5438\u53D6\u4EBA\u7C7B\u7684\u7CBE\u6C14\u3002",
  680: "\uFF12\u628A\u5251\u4F1A\u7528\u4EE4\u4EBA\u773C\u82B1\u7F2D\u4E71\u7684\u901F\u5EA6\u4E0D\u65AD\u4EA4\u66FF\u653B\u51FB\u548C\u9632\u5FA1\uFF0C\u501F\u4EE5\u5236\u670D\u730E\u7269\u3002",
  681: "\u575A\u76FE\u5251\u602A\u66FE\u7ECF\u7528\u5F3A\u5927\u7684\u7075\u529B\u63A7\u5236\u4EBA\u548C\u5B9D\u53EF\u68A6\uFF0C\u5EFA\u7ACB\u4E86\u9002\u5408\u81EA\u5DF1\u751F\u6D3B\u7684\u56FD\u5BB6\u3002",
  682: "\u8EAB\u4E0A\u98D8\u51FA\u7684\u9999\u6C14\u80FD\u8BA9\u4EBA\u4EEC\u795E\u9B42\u98A0\u5012\u3002\u8D35\u5987\u4EEC\u5BF9\u5B83\u949F\u7231\u4E07\u5206\u3002",
  683: "\u4F1A\u53D1\u51FA\u6076\u81ED\u8BA9\u654C\u4EBA\u4E27\u5931\u6218\u610F\uFF0C\u6216\u8005\u53D1\u51FA\u82B3\u9999\u7684\u5473\u9053\u6765\u5E2E\u52A9\u81EA\u5DF1\u7684\u4F19\u4F34\u3002",
  684: "\u84EC\u677E\u7684\u4F53\u6BDB\u95FB\u8D77\u6765\u5C31\u50CF\u68C9\u82B1\u7CD6\u4E00\u6837\u751C\u751C\u7684\u3002\u4F1A\u653E\u51FA\u9ECF\u7CCA\u7CCA\u7684\u4E1D\u7F20\u4F4F\u654C\u4EBA\u3002",
  685: "\u56E0\u4E3A\u4F53\u6BDB\u91CC\u5BCC\u542B\u7A7A\u6C14\uFF0C\u6240\u4EE5\u6478\u8D77\u6765\u5341\u5206\u67D4\u8F6F\uFF0C\u91CD\u91CF\u4E5F\u6BD4\u770B\u8D77\u6765\u8981\u8F7B\u3002",
  686: "\u4F1A\u8BA9\u654C\u4EBA\u770B\u5230\u81EA\u5DF1\u95EA\u70C1\u7684\u53D1\u5149\u4F53\u6765\u8BA9\u5BF9\u65B9\u4E27\u5931\u6218\u610F\uFF0C\u7136\u540E\u8D81\u673A\u9003\u4E4B\u592D\u592D\u3002",
  687: "\u636E\u8BF4\u90A3\u4E9B\u80FD\u591F\u6539\u53D8\u5386\u53F2\u7684\u91CD\u5927\u4E8B\u4EF6\u5176\u5B9E\u90FD\u548C\u4E4C\u8D3C\u738B\u7684\u50AC\u7720\u80FD\u529B\u6709\u5173\u3002",
  688: "\u5982\u679C\uFF12\u53EA\u9F9F\u811A\u811A\u914D\u5408\u5F97\u4E0D\u597D\uFF0C\u4E0D\u4F46\u65E0\u6CD5\u6709\u6548\u5730\u653B\u51FB\u548C\u9632\u5FA1\uFF0C\u751A\u81F3\u6CA1\u529E\u6CD5\u751F\u5B58\u4E0B\u53BB\u3002",
  689: "\u7528\u624B\u638C\u4E0A\u7684\u773C\u73E0\u6765\u89C2\u5BDF\u524D\u540E\u5DE6\u53F3\u7684\u72B6\u51B5\u3002\u9047\u4E0A\u5371\u673A\u65F6\u624B\u811A\u4F1A\u81EA\u5DF1\u52A8\u8D77\u6765\u6253\u5012\u5BF9\u624B\u3002",
  690: "\u770B\u4E0A\u53BB\u5F88\u50CF\u8150\u70C2\u7684\u6D77\u85FB\uFF0C\u56E0\u6B64\u4F1A\u85CF\u8EAB\u4E8E\u6F02\u5728\u6D77\u91CC\u7684\u788E\u85FB\u4E2D\uFF0C\u9A97\u8FC7\u654C\u4EBA\u7684\u773C\u775B\u3002",
  691: "\u4F1A\u901A\u8FC7\u5C06\u5934\u4E0A\u7684\u4F1E\u72B6\u90E8\u5206\u4F38\u51FA\u6D77\u9762\u5438\u6536\u9633\u5149\u7684\u65B9\u5F0F\uFF0C\u5728\u4F53\u5185\u5236\u9020\u9F99\u4E4B\u80FD\u91CF\u3002",
  692: "\u901A\u8FC7\u5F15\u7206\u79EF\u84C4\u5728\u53F3\u81C2\u94B3\u5B50\u4E2D\u7684\u6C14\u4F53\uFF0C\u50CF\u53D1\u5C04\u5B50\u5F39\u822C\u5C06\u6C34\u55B7\u5C04\u51FA\u53BB\uFF0C\u51FB\u5012\u654C\u4EBA\u3002",
  693: "\u53F3\u81C2\u662F\u80FD\u591F\u55B7\u5C04\u6D77\u6C34\u70AE\u5F39\u7684\u5927\u70AE\u3002\u5A01\u529B\u5927\u5230\u8DB3\u4EE5\u51FB\u6C89\u6CB9\u8F6E\u3002",
  694: "\u62E5\u6709\u592A\u9633\u80FD\u53D1\u7535\u7684\u7ED3\u6784\u3002\u5982\u679C\u6709\u4EBA\u6253\u6270\u5B83\u53D1\u7535\uFF0C\u5B83\u5C31\u4F1A\u56E0\u5FC3\u7406\u538B\u529B\u800C\u8870\u5F31\u3002",
  695: "\u5982\u679C\u5C55\u5F00\u9888\u4F1E\u6C90\u6D74\u9633\u5149\uFF0C\u5355\u51ED\uFF11\u53EA\u5149\u7535\u4F1E\u8725\u5C31\u80FD\u5236\u9020\u51FA\u5927\u57CE\u5E02\u6240\u9700\u7684\u7535\u529B\u3002",
  696: "\u53C8\u4EFB\u6027\u53C8\u7231\u6492\u5A07\u3002\u5373\u4F7F\u5B83\u53EA\u662F\u95F9\u7740\u73A9\uFF0C\u4E5F\u4F1A\u8BA9\u8BAD\u7EC3\u5BB6\u53D7\u91CD\u4F24\u3002",
  697: "\u5982\u679C\u88AB\u5B83\u7684\u5927\u989A\u54AC\u5230\uFF0C\u8FDE\u6C7D\u8F66\u90FD\u4F1A\u53D8\u5F97\u7C89\u788E\u3002\u662F\u53E4\u4EE3\u4E16\u754C\u7684\u738B\u8005\u3002",
  698: "\u5DF2\u7ECF\u706D\u7EDD\u7684\u53E4\u4EE3\u5B9D\u53EF\u68A6\u3002\u6709\u65F6\u5019\u5B83\u8FD8\u4F1A\u4EE5\u51B0\u5C01\u7684\u72B6\u6001\u88AB\u53D1\u73B0\u5594\u3002",
  699: "\u5F53\u5B83\u88AB\u6FC0\u6012\u65F6\uFF0C\u5C31\u4F1A\u55B7\u51FA\u731B\u70C8\u7684\u51B7\u6C14\uFF0C\u628A\u5468\u56F4\u90FD\u51B0\u5C01\u8D77\u6765\u3002",
  700: "\u4F3D\u52D2\u5C14\u5730\u533A\u7684\u7AE5\u8BDD\u4E2D\u6709\u7740\u7F8E\u4E3D\u7684\u4ED9\u5B50\u4F0A\u5E03\u51FB\u9000\u4E86\u53EF\u6015\u7684\u9F99\u5B9D\u53EF\u68A6\u7684\u6545\u4E8B\u3002",
  701: "\u5728\u4F7F\u51FA\u81F4\u547D\u7684\u7EDD\u62DB\u4E4B\u524D\u4E00\u5B9A\u8981\u5148\u6446\u51FA\u534E\u4E3D\u7684\u59FF\u52BF\u3002\u6709\u65F6\u4E5F\u4F1A\u5728\u8FD9\u4E00\u523B\u906D\u5230\u53CD\u51FB\u3002",
  702: "\u7531\u4E8E\u53D1\u7535\u7684\u80FD\u529B\u5F31\uFF0C\u4F1A\u4ECE\u63D2\u5EA7\u6216\u5176\u4ED6\u7684\u7535\u6C14\u5B9D\u53EF\u68A6\u90A3\u91CC\u5077\u7535\u3002",
  703: "\u636E\u8BF4\u5728\u4E16\u754C\u4E0A\u7684\u67D0\u5904\uFF0C\u6709\u4E2A\u6C89\u7761\u7740\u8BB8\u591A\u5C0F\u788E\u94BB\u7684\u77FF\u8109\uFF0C\u5B83\u4EEC\u7684\u5973\u738B\u4E5F\u5728\u90A3\u91CC\u3002",
  704: "\u5B83\u7684\u89E6\u89D2\u662F\u4F18\u79C0\u7684\u611F\u89C9\u5668\u5B98\u3002\u53EA\u8981\u611F\u89C9\u5230\u6709\u654C\u4EBA\u5C31\u4F1A\u7ACB\u523B\u85CF\u8D77\u6765\uFF0C\u4EE5\u6B64\u5B58\u6D3B\u5230\u4E86\u73B0\u5728\u3002",
  705: "\u80CC\u4E0A\u7684\u7A81\u8D77\u7269\u91CC\u88C5\u7740\u5B83\u5C0F\u5C0F\u7684\u8111\u5B50\uFF0C\u91CC\u9762\u53EA\u60F3\u7740\u5403\u996D\u548C\u9003\u79BB\u654C\u4EBA\u8FD9\u4E24\u4EF6\u4E8B\u3002",
  706: "\u7528\u4F38\u957F\u89D2\u4EA7\u751F\u7684\u529B\u9053\u6765\u653B\u51FB\u5BF9\u624B\uFF0C\u4EA7\u751F\u7684\u5A01\u529B\u6BD4\u91CD\u91CF\u7EA7\u62F3\u51FB\u624B\u7684\u62F3\u51FB\u8FD8\u5F3A\uFF11\uFF10\uFF10\u500D\u3002",
  707: "\u4F1A\u7528\u5934\u7684\u524D\u7AEF\u5438\u53D6\u91D1\u5C5E\u79BB\u5B50\u3002\u4E4B\u6240\u4EE5\u957F\u5F97\u50CF\u94A5\u5319\uFF0C\u636E\u8BF4\u662F\u56E0\u4E3A\u592A\u8FC7\u559C\u6B22\u94A5\u5319\uFF0C\u60C5\u4E0D\u81EA\u7981\u8FDB\u884C\u4E86\u6A21\u4EFF\u3002",
  708: "\u7528\u7C7B\u4F3C\u4EBA\u7C7B\u5C0F\u5B69\u7684\u58F0\u97F3\u9E23\u53EB\uFF0C\u628A\u5927\u4EBA\u5F15\u5230\u68EE\u6797\u7684\u6DF1\u5904\uFF0C\u8BA9\u4ED6\u4EEC\u5728\u5176\u4E2D\u8FF7\u5931\u65B9\u5411\u3002",
  709: "\u811A\u5C16\u4F38\u51FA\u6765\u7684\u6839\u987B\u80FD\u8FDE\u7ED3\u68EE\u6797\u4E2D\u7684\u6811\u6728\uFF0C\u5E76\u4E14\u81EA\u7531\u81EA\u5728\u5730\u52A0\u4EE5\u64CD\u7EB5\u3002",
  710: "\u5357\u74DC\u7684\u6D1E\u91CC\u53D1\u51FA\u7684\u5149\u4F1A\u50AC\u7720\u5E76\u63A7\u5236\u770B\u5230\u5B83\u7684\u4EBA\u548C\u5B9D\u53EF\u68A6\u3002",
  711: "\u5357\u74DC\u602A\u4EBA\u4F1A\u5728\u6714\u6708\u7684\u591C\u91CC\u53BB\u522B\u4EBA\u5BB6\u95E8\u53E3\u6572\u95E8\u3002\u5F00\u4E86\u95E8\u7684\u4EBA\u4F1A\u88AB\u5B83\u5E26\u5F80\u53E6\u4E00\u4E2A\u4E16\u754C\u3002",
  712: "\u6816\u606F\u5728\u6781\u5176\u5BD2\u51B7\u7684\u5730\u57DF\u3002\u4F1A\u628A\u81EA\u5DF1\u7684\u811A\u51BB\u5728\u51B0\u5CA9\u602A\u7684\u80CC\u4E0A\u56FA\u5B9A\u8D77\u6765\u3002",
  713: "\u867D\u7136\u8EAB\u4F53\u7684\u88C2\u7F1D\u4F1A\u56E0\u767D\u5929\u7684\u6D3B\u52A8\u800C\u53D8\u5927\uFF0C\u4F46\u53EA\u8981\u4E00\u665A\u5C31\u80FD\u5168\u90E8\u957F\u597D\u3002",
  714: "\u53EF\u4EE5\u63A7\u5236\u6240\u6709\u9891\u7387\u7684\u97F3\u6CE2\u3002\u5C31\u7B97\u662F\u4F53\u578B\u5DE8\u5927\u7684\u5B9D\u53EF\u68A6\uFF0C\u4E5F\u5BF9\u5B83\u7684\u8D85\u97F3\u6CE2\u675F\u624B\u65E0\u7B56\u3002",
  715: "\u5728\u9ED1\u6697\u4E2D\u4E00\u8FB9\u98DE\u884C\u4E00\u8FB9\u53D1\u51FA\u80FD\u7C89\u788E\u5CA9\u77F3\u7684\u8D85\u97F3\u6CE2\u75DB\u51FB\u654C\u4EBA\uFF0C\u7136\u540E\u7528\u5229\u9F7F\u7ED9\u4E88\u81F4\u547D\u7684\u4E00\u51FB\u3002",
  716: "\u54F2\u5C14\u5C3C\u4E9A\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u751F\u547D\u5B9D\u53EF\u68A6\u3002",
  717: "\u4F0A\u88F4\u5C14\u5854\u5C14\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u7834\u574F\u5B9D\u53EF\u68A6\u3002",
  718: "\u636E\u8BF4\uFF0C\u5728\u4E0E\u5A01\u80C1\u5230\u751F\u6001\u7CFB\u7EDF\u8005\u6218\u6597\u65F6\uFF0C\u5B83\u4F1A\u53D8\u5316\u4E3A\u66F4\u5F3A\u5927\u7684\u6837\u5B50\u3002",
  719: "\u8482\u5B89\u5E0C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u5B9D\u77F3\u5B9D\u53EF\u68A6\u3002",
  720: "\u80E1\u5E15\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u987D\u7AE5\u5B9D\u53EF\u68A6\u3002",
  721: "\u6CE2\u5C14\u51EF\u5C3C\u6069\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516D\u4E16\u4EE3\u7684\u84B8\u6C7D\u5B9D\u53EF\u68A6\u3002",
  722: "\u767D\u5929\u5229\u7528\u5149\u5408\u4F5C\u7528\u79EF\u84C4\u529B\u91CF\uFF0C\u5230\u4E86\u665A\u4E0A\u5219\u4F1A\u6084\u65E0\u58F0\u606F\u5730\u5728\u7A7A\u4E2D\u98DE\u7FD4\uFF0C\u5BFB\u627E\u730E\u7269\u3002",
  723: "\u5BF9\u6574\u7406\u7FC5\u8180\u4E1D\u6BEB\u4E0D\u4F1A\u6020\u6162\u3002\u8FD9\u4E0D\u5355\u662F\u56E0\u4E3A\u5B83\u6CE8\u91CD\u5F62\u8C61\uFF0C\u4E5F\u662F\u4E3A\u4E86\u8BA9\u5203\u7FBD\u4FDD\u6301\u9510\u5229\u3002",
  724: "\u53EA\u8981\uFF10.\uFF11\u79D2\u5C31\u53EF\u4EE5\u5728\u7FC5\u8180\u7684\u85E4\u8513\u4E0A\u642D\u597D\u7BAD\u7FBD\u3001\u5C04\u5411\u654C\u4EBA\uFF0C\u5E76\u5728\u654C\u4EBA\u53D1\u73B0\u524D\u8D2F\u7A7F\u5176\u8981\u5BB3\u3002",
  725: "\u5982\u679C\u5728\u5F97\u5230\u706B\u6591\u55B5\u7684\u4FE1\u4EFB\u524D\u5C31\u60F3\u629A\u6478\u5B83\u7684\u8BDD\uFF0C\u8981\u5C0F\u5FC3\u5B83\u7528\u5C16\u9510\u7684\u722A\u5B50\u6293\u4F60\u3002",
  726: "\u5982\u679C\u654C\u4EBA\u5B9E\u529B\u5F3A\u52B2\uFF0C\u5B83\u4FBF\u4F1A\u66F4\u6709\u6218\u6597\u7684\u6B32\u671B\uFF0C\u706B\u7130\u94C3\u94DB\u7684\u706B\u529B\u4E5F\u4F1A\u968F\u4E4B\u4E0A\u5347\u3002",
  727: "\u867D\u7136\u884C\u4E3A\u4E3E\u6B62\u5341\u5206\u7C97\u91CE\uFF0C\u5374\u4E5F\u6709\u7740\u4F1A\u53BB\u5E2E\u52A9\u5F31\u5C0F\u5B9D\u53EF\u68A6\u7684\u6E29\u67D4\u4E00\u9762\u3002",
  728: "\u6BCF\u5929\u62FC\u547D\u5730\u7EC3\u4E60\uFF0C\u624D\u7EC8\u4E8E\u80FD\u591F\u5236\u9020\u51FA\u53C8\u5927\u53C8\u597D\u7528\u7684\u6C14\u7403\u3002",
  729: "\u5230\u4E86\u98CE\u5E73\u6D6A\u9759\u7684\u591C\u665A\uFF0C\u4F1A\u914D\u5408\u9886\u961F\u897F\u72EE\u6D77\u58EC\u7684\u6B4C\u58F0\u548C\u4F19\u4F34\u4EEC\u4E00\u8D77\u8DF3\u821E\u3002",
  730: "\u5BF9\u6218\u5C31\u662F\u897F\u72EE\u6D77\u58EC\u7684\u821E\u53F0\u3002\u5B83\u90A3\u6B4C\u58F0\u548C\u821E\u52A8\u6C14\u7403\u7684\u6837\u5B50\u4F7F\u89C2\u6218\u7684\u4EBA\u4EEC\u4E3A\u4E4B\u503E\u5012\u3002",
  731: "\u62E5\u6709\u770B\u7740\u5F88\u7EC6\uFF0C\u5374\u5F88\u5F3A\u97E7\u7684\u9888\u90E8\u808C\u8089\u3002\u80FD\u4EE5\u6BCF\u79D2\uFF11\uFF16\u8FDE\u51FB\u7684\u901F\u5EA6\u731B\u5544\u6811\u6728\u3002",
  732: "\u4F1A\u5C06\u5403\u6389\u7684\u6811\u679C\u79CD\u5B50\u4ECE\u53E3\u4E2D\u5C04\u51FA\u3002\u79CD\u5B50\u6563\u843D\u5728\u5927\u5730\u4E0A\uFF0C\u65B0\u7684\u8349\u6728\u4FBF\u4F1A\u751F\u957F\u51FA\u6765\u3002",
  733: "\u56E0\u6210\u53CC\u6210\u5BF9\u611F\u60C5\u548C\u7766\u800C\u95FB\u540D\u3002\u5B83\u88AB\u89C6\u4E3A\u4E00\u79CD\u5409\u7965\u7684\u8C61\u5F81\uFF0C\u5E38\u88AB\u5E26\u5230\u7ED3\u5A5A\u4EEA\u5F0F\u53BB\u3002",
  734: "\u4EC0\u4E48\u90FD\u5403\uFF0C\u4F46\u559C\u6B22\u5403\u65B0\u9C9C\u7684\u6D3B\u7269\u3002\u6240\u4EE5\u4F1A\u4E3A\u4E86\u5BFB\u627E\u730E\u7269\u5728\u8DEF\u4E0A\u56DB\u5904\u6E38\u8D70\u3002",
  735: "\u5FCD\u8010\u529B\u975E\u5E38\u5F3A\uFF0C\u4F46\u5982\u679C\u89C1\u5230\u5B83\u7231\u5403\u7684\u5C0F\u62C9\u8FBE\uFF0C\u5C31\u4F1A\u5FD8\u4E4E\u6240\u4EE5\u5730\u6251\u8FC7\u53BB\u3002",
  736: "\u4F1A\u7528\u5DE8\u5927\u7684\u989A\u90E8\u5728\u68EE\u6797\u4E2D\u6316\u5730\u5236\u9020\u5DE2\u7A74\u3002\u6700\u559C\u6B22\u751C\u751C\u7684\u6811\u6C41\u3002",
  737: "\u866B\u7535\u5B9D\u6D88\u5316\u5403\u6389\u7684\u843D\u53F6\u65F6\u4F1A\u4EA7\u751F\u7535\u80FD\u3002\u5B83\u4F1A\u628A\u8FD9\u4E9B\u7535\u80FD\u50A8\u5B58\u5728\u81EA\u5DF1\u809A\u5B50\u4E0A\u7684\u7535\u56CA\u4E2D\u3002",
  738: "\u5982\u679C\u5B83\u5728\u98DE\u7FD4\u65F6\u628A\u866B\u7535\u5B9D\u62B1\u4F4F\u5F53\u4F5C\u5907\u7528\u7535\u6C60\uFF0C\u5C31\u80FD\u8FDE\u7EED\u53D1\u5C04\u7535\u529B\u8D85\u9AD8\u7684\u7535\u78C1\u5149\u675F\u3002",
  739: "\u6709\u65F6\u4F1A\u628A\u6930\u86CB\u6811\u9519\u8BA4\u4E3A\u6930\u5B50\u6811\u800C\u722C\u4E0A\u53BB\u3002\u60F9\u6012\u6930\u86CB\u6811\u540E\u88AB\u6296\u843D\u4E0B\u6765\uFF0C\u5E76\u906D\u5230\u8E29\u8E0F\u3002",
  740: "\u6BD4\u8D77\u601D\u8003\uFF0C\u4F1A\u5148\u8BD5\u7740\u6253\u6253\u770B\u3002\u66FE\u7ECF\u6709\u8FC7\u7528\u62F3\u5934\u731B\u653B\u6253\u9000\u96EA\u5D29\u7684\u8BB0\u5F55\u3002",
  741: "\u5438\u98DF\u4E86\u6731\u7EA2\u8272\u82B1\u871C\u7684\u82B1\u821E\u9E1F\u3002\u8BAD\u7EC3\u5BB6\u5F04\u9519\u6307\u793A\u7684\u8BDD\u5C31\u4F1A\u975E\u5E38\u751F\u6C14\u3002\u662F\u60C5\u611F\u53D8\u5316\u975E\u5E38\u5267\u70C8\u7684\u5BB6\u4F19\u3002",
  742: "\u4ECE\u654C\u4EBA\u6563\u53D1\u51FA\u7684\u6C14\u573A\u6765\u5224\u65AD\u5BF9\u65B9\u4E0B\u4E00\u6B65\u7684\u884C\u52A8\u3002\u80FD\u8F7B\u76C8\u5730\u8EB2\u5F00\u653B\u51FB\u5E76\u8FDB\u884C\u53CD\u51FB\u3002",
  743: "\u6700\u8BA8\u538C\u96E8\u6C34\u5F04\u6E7F\u81EA\u5DF1\u3002\u56E0\u4E3A\u4F3D\u52D2\u5C14\u5730\u533A\u9634\u5929\u5C45\u591A\uFF0C\u6240\u4EE5\u5F88\u96BE\u89C1\u5F97\u5230\u5B83\u7684\u8EAB\u5F71\u3002",
  744: "\u5C06\u8116\u5B50\u4E0A\u7684\u5CA9\u77F3\u5411\u5730\u9762\u53D1\u5C04\uFF0C\u4EE5\u6B64\u5A01\u5413\u5BF9\u624B\u3002\u5728\u5BF9\u65B9\u754F\u7F29\u7684\u5239\u90A3\u53D1\u8D77\u88AD\u51FB\u3002",
  745: "\u4F1A\u7528\u654F\u6377\u7684\u52A8\u4F5C\u5C06\u730E\u7269\u4E00\u70B9\u4E00\u70B9\u903C\u5165\u7EDD\u5883\u3002\u5229\u9F7F\u603B\u662F\u7784\u51C6\u7740\u5BF9\u65B9\u7684\u8981\u5BB3\u3002",
  746: "\u611F\u89C9\u5230\u5371\u9669\u65F6\u773C\u775B\u5C31\u4F1A\u53D8\u5F97\u6E7F\u6DA6\u3002\u773C\u6CEA\u7684\u5149\u4EAE\u4F1A\u6210\u4E3A\u53EC\u96C6\u4F19\u4F34\u7684\u4FE1\u53F7\uFF0C\u8BA9\u8BB8\u591A\u7684\u5F31\u4E01\u9C7C\u805A\u5728\u4E00\u8D77\u3002",
  747: "\u548C\u963F\u7F57\u62C9\u7684\u597D\u574F\u661F\u4E0D\u540C\uFF0C\u4F3D\u52D2\u5C14\u7684\u597D\u574F\u661F\u8FD8\u6CA1\u53D1\u73B0\u5230\u592A\u9633\u73CA\u745A\u7684\u679D\u6709\u591A\u597D\u5403\u3002",
  748: "\u4F53\u5185\u7684\u6BD2\u56CA\u4E2D\u50A8\u5B58\u7740\u6EE1\u6EE1\u7684\u5267\u6BD2\uFF0C\u6BD2\u6027\u5F3A\u5230\u80FD\u8BA9\u543C\u9CB8\u738B\u90FD\u75DB\u82E6\u4E09\u5929\u4E09\u591C\u3002",
  749: "\u5728\u628A\u81EA\u5DF1\u5403\u571F\u5236\u9020\u51FA\u7684\u6CE5\u5DF4\u6D82\u5728\u811A\u4E0A\u4E4B\u540E\uFF0C\u65E0\u8BBA\u8D70\u5728\u8DEF\u51B5\u591A\u4E48\u5DEE\u7684\u8DEF\u4E0A\u90FD\u4E0D\u4F1A\u6253\u6ED1\u3002",
  750: "\u62E5\u6709\u5F88\u5F3A\u7684\u8010\u529B\uFF0C\u53EF\u4EE5\u4E0D\u7720\u4E0D\u4F11\u5730\u62C9\u7740\uFF11\uFF10\u5428\u91CD\u7684\u8D27\u7269\u7EB5\u8D2F\u4F3D\u52D2\u5C14\u5730\u533A\u3002",
  751: "\u5E73\u65F6\u751F\u6D3B\u5728\u6C34\u4E2D\uFF0C\u4E5F\u4F1A\u6234\u4E0A\u6C34\u6CE1\u53BB\u9646\u5730\u4E0A\u5BFB\u627E\u98DF\u7269\u3002",
  752: "\u628A\u6EF4\u86DB\u653E\u8FDB\u5934\u4E0A\u7684\u6C34\u6CE1\u91CC\uFF0C\u4E00\u8FB9\u5582\u5B83\u5403\u5269\u7684\u98DF\u7269\uFF0C\u4E00\u8FB9\u7167\u987E\u5B83\u3002",
  753: "\u767D\u5929\u6C90\u6D74\u9633\u5149\uFF0C\u547C\u547C\u5927\u7761\u3002\u5230\u4E86\u534A\u591C\u624D\u9192\u6765\u5E76\u5F00\u59CB\u6D3B\u52A8\u3002",
  754: "\u53CC\u81C2\u7684\u82B1\u74E3\u65E2\u8584\u53C8\u950B\u5229\u3002\u8FD8\u80FD\u591F\u79EF\u84C4\u9633\u5149\u53D1\u5C04\u5149\u675F\u3002",
  755: "\u767D\u5929\u4E5F\u751F\u6D3B\u5728\u660F\u6697\u7684\u68EE\u6797\u91CC\u3002\u4F1A\u4E00\u8FB9\u95EA\u70C1\u4E00\u8FB9\u6563\u64AD\u53D1\u5149\u7684\u5B62\u5B50\u6765\u8BA9\u654C\u4EBA\u9677\u5165\u6C89\u7761\u3002",
  756: "\u5982\u679C\u5927\u534A\u591C\u5728\u68EE\u6797\u7684\u6DF1\u5904\u770B\u89C1\u5149\u4EAE\uFF0C\u8BB0\u4F4F\u5343\u4E07\u4E0D\u8981\u63A5\u8FD1\u3002\u706F\u7F69\u591C\u83C7\u4F1A\u8BA9\u4F60\u7761\u7740\u7684\u3002",
  757: "\u6084\u6084\u5730\u4ECE\u80CC\u540E\u9760\u8FD1\u730E\u7269\uFF0C\u5728\u5BF9\u65B9\u5BDF\u89C9\u4E4B\u524D\u91CA\u653E\u6BD2\u6C14\uFF0C\u8BA9\u5BF9\u65B9\u52A8\u5F39\u4E0D\u5F97\u3002",
  758: "\u636E\u8BF4\u7130\u540E\u8725\u4E4B\u95F4\u5728\u4E89\u6597\u65F6\uFF0C\u662F\u901A\u8FC7\u6BD4\u62FC\u8C01\u5E26\u7740\u66F4\u591A\u53EA\u96C4\u6027\u591C\u76D7\u706B\u8725\u6765\u5B9A\u80DC\u8D1F\u7684\u3002",
  759: "\u4E3A\u4E86\u4FDD\u62A4\u81EA\u5DF1\u7684\u8EAB\u4F53\u800C\u80E1\u4E71\u6325\u821E\u524D\u811A\u7684\u6837\u5B50\u867D\u7136\u53EF\u7231\uFF0C\u5A01\u529B\u5374\u5927\u5230\u80FD\u5C06\u5927\u6811\u6298\u65AD\u3002",
  760: "\u4F1A\u7528\u4EE4\u683C\u6597\u5BB6\u90FD\u65E0\u5730\u81EA\u5BB9\u7684\u6280\u672F\u628A\u902E\u4F4F\u7684\u730E\u7269\u5939\u5728\u814B\u4E0B\uFF0C\u5E26\u56DE\u81EA\u5DF1\u7684\u4F4F\u5904\u3002",
  761: "\u53D7\u5230\u88AD\u51FB\u65F6\u6D41\u4E0B\u7684\u6C57\u6C34\u975E\u5E38\u751C\u7F8E\u53EF\u53E3\u3002\u90A3\u79CD\u9999\u6C14\u4F1A\u5438\u5F15\u66F4\u591A\u654C\u4EBA\u7684\u6CE8\u610F\u3002",
  762: "\u4F1A\u7528\u5934\u90E8\u7684\u58F3\u76D6\u51FB\u6253\u98DE\u6765\u5544\u98DF\u81EA\u5DF1\u7684\u84DD\u9E26\uFF0C\u5E76\u4E14\u5BF9\u5B83\u4F7F\u51FA\u731B\u70C8\u7684\u8E22\u51FB\u3002",
  763: "\u7528\u53C8\u5C16\u53C8\u786C\u7684\u811A\u5C16\u65BD\u5C55\u811A\u8E22\uFF0C\u671D\u5BF9\u624B\u7684\u8EAB\u4F53\u548C\u5FC3\u7075\u7559\u4E0B\u65E0\u6CD5\u78E8\u706D\u7684\u521B\u4F24\u3002",
  764: "\u6563\u53D1\u7740\u8FF7\u4EBA\u9999\u6C14\u7684\u5B9D\u53EF\u68A6\u3002\u7531\u4E8E\u6BCF\u53EA\u82B1\u7597\u73AF\u73AF\u8EAB\u4E0A\u7684\u82B1\u90FD\u4E0D\u4E00\u6837\uFF0C\u6240\u4EE5\u9999\u5473\u4E5F\u5404\u4E0D\u76F8\u540C\u3002",
  765: "\u5BF9\u68EE\u6797\u7684\u5404\u4E2A\u89D2\u843D\u90FD\u4E86\u5982\u6307\u638C\u3002\u5982\u679C\u6709\u5B9D\u53EF\u68A6\u53D7\u4F24\u4E86\uFF0C\u5C31\u4F1A\u53BB\u5BFB\u627E\u836F\u8349\u4E3A\u5B83\u4EEC\u6CBB\u7597\u3002",
  766: "\uFF12\uFF10\u51E0\u53EA\u5F62\u6210\u56E2\u961F\u6765\u751F\u6D3B\u3002\u9760\u7740\u6BCF\u4E2A\u6210\u5458\u660E\u786E\u7684\u5206\u5DE5\uFF0C\u5728\u4E25\u82DB\u7684\u5927\u81EA\u7136\u4E2D\u751F\u5B58\u4E0B\u6765\u3002",
  767: "\u6210\u7FA4\u805A\u96C6\uFF0C\u968F\u65F6\u63D0\u9AD8\u8B66\u60D5\u3002\u53EA\u8981\u5BDF\u89C9\u5230\u6709\u654C\u4EBA\uFF0C\u5C31\u4F1A\u5206\u6563\u5F00\u6765\u56DB\u5904\u9003\u7A9C\u3002",
  768: "\u751F\u6D3B\u5728\u6D77\u5E95\u7684\u6D1E\u7A9F\u6216\u6C89\u8239\u91CC\u3002\u4F1A\u53BB\u548C\u516B\u722A\u6B66\u5E08\u51B3\u6218\uFF0C\u8F93\u6389\u7684\u4E00\u65B9\u4FBF\u4F1A\u6210\u4E3A\u5BF9\u65B9\u7684\u98DF\u7269\u3002",
  769: "\u4E3B\u8981\u6816\u606F\u5728\u6C99\u6EE9\u4E0A\u3002\u64CD\u7EB5\u628A\u624B\u4F38\u8FDB\u81EA\u5DF1\u5634\u91CC\u7684\u5BF9\u624B\uFF0C\u4ECE\u800C\u8BA9\u81EA\u5DF1\u53D8\u5F97\u66F4\u5927\u3002",
  770: "\u867D\u7136\u4F4F\u5728\u6C99\u6EE9\u4E0A\uFF0C\u4F46\u662F\u8BA8\u538C\u6C34\u3002\u8981\u662F\u6DCB\u4E86\u5927\u96E8\uFF0C\u5C31\u65E0\u6CD5\u7EF4\u6301\u57CE\u5821\u7684\u9020\u578B\u3002",
  771: "\u8986\u76D6\u7740\u76AE\u80A4\u7684\u7C98\u6DB2\u5177\u6709\u51FA\u4F17\u7684\u4FDD\u6E7F\u6548\u679C\uFF0C\u5373\u4F7F\u5728\u9646\u5730\u4E0A\u5F85\u597D\u51E0\u5929\u4E5F\u4E0D\u4F1A\u5E72\u6389\u3002",
  772: "\u4EE5\u795E\u8BDD\u4E2D\u7684\u5B9D\u53EF\u68A6\u4E3A\u539F\u578B\u6240\u521B\u9020\u51FA\u7684\u5B9D\u53EF\u68A6\uFF0C\u88AB\u6234\u4E0A\u4E86\u6291\u5236\u529B\u91CF\u5931\u63A7\u7684\u9762\u7F69\u3002",
  773: "\u4E0E\u6240\u4FE1\u8D56\u7684\u8BAD\u7EC3\u5BB6\u4E4B\u95F4\u7684\u7275\u7ECA\u662F\u89E3\u653E\u5B83\u771F\u6B63\u529B\u91CF\u7684\u6700\u540E\u4E00\u4E2A\u8981\u7D20\u3002",
  774: "\u5916\u58F3\u975E\u5E38\u575A\u56FA\uFF0C\u4F46\u843D\u5230\u5730\u4E0A\u7684\u51B2\u51FB\u4F1A\u8BA9\u5B83\u788E\u6210\u7EC6\u5C51\u3002",
  775: "\u5230\u6B7B\u90FD\u4E00\u76F4\u662F\u7761\u7740\u7684\u72B6\u6001\uFF0C\u662F\u56E0\u4E3A\u5403\u7684\u53F6\u5B50\u91CC\u542B\u6709\u7C7B\u4F3C\u9EBB\u9189\u836F\u7684\u6210\u5206\u3002",
  776: "\u5728\u706B\u5C71\u4E0A\u751F\u6D3B\uFF0C\u5403\u4E0B\u7684\u786B\u78FA\u5C31\u662F\u7532\u58F3\u4E0A\u70B8\u836F\u7684\u539F\u6599\u3002\u8FDE\u7CAA\u4FBF\u4E5F\u4F1A\u7206\u70B8\uFF0C\u5341\u5206\u5371\u9669\u3002",
  777: "\u5728\u5371\u6025\u65F6\u523B\u4F1A\u628A\u8EAB\u4F53\u5377\u6210\u4E00\u56E2\uFF0C\u5012\u7AD6\u8D77\u80CC\u4E0A\u7684\u5C16\u523A\uFF0C\u4E0D\u5206\u9752\u7EA2\u7682\u767D\u5730\u53D1\u51FA\u7535\u51FB\u3002",
  778: "\u6709\u4E00\u4F4D\u5B66\u8005\u4E3A\u4E86\u7814\u7A76\u800C\u770B\u4E86\u5B83\u7684\u7834\u5E03\u91CC\u9762\uFF0C\u7ED3\u679C\u60A3\u4E0A\u602A\u75C5\u800C\u79BB\u5F00\u4EBA\u4E16\u3002",
  779: "\u539A\u5B9E\u7684\u76AE\u80A4\u8FDE\u597D\u574F\u661F\u7684\u9488\u4E5F\u7A7F\u4E0D\u900F\u3002\u4F1A\u7528\u7ED3\u5B9E\u7684\u7259\u9F7F\u560E\u5623\u560E\u5623\u5730\u54AC\u788E\u9488\u5403\u4E0B\u53BB\u3002",
  780: "\u5FC3\u5730\u5584\u826F\u7231\u4EB2\u8FD1\u4EBA\uFF0C\u4F46\u53EA\u8981\u751F\u6C14\u5C31\u4F1A\u522E\u8D77\u5F3A\u98CE\u5439\u5012\u4E00\u5207\u3002",
  781: "\u628A\u951A\u629B\u5230\u6D77\u91CC\uFF0C\u4F0F\u51FB\u730E\u7269\u3002\u4F1A\u53BB\u6355\u6349\u5DE8\u5927\u7684\u543C\u9CB8\u738B\uFF0C\u5438\u53D6\u5B83\u4EEC\u7684\u7CBE\u6C14\u3002",
  782: "\u4F53\u6BDB\u53D8\u6210\u4E86\u50CF\u91D1\u5C5E\u4E00\u822C\u575A\u786C\u7684\u9CDE\u7247\u3002\u901A\u8FC7\u6572\u51FB\u9CDE\u7247\u6765\u548C\u4F19\u4F34\u4EA4\u6D41\u3002",
  783: "\u6572\u54CD\u9CDE\u7247\uFF0C\u53D1\u51FA\u543C\u58F0\uFF0C\u63A5\u7740\u5411\u5BF9\u624B\u53D1\u8D77\u6311\u6218\uFF0C\u5E76\u7528\u950B\u5229\u7684\u722A\u5B50\u6495\u88C2\u5BF9\u624B\u3002",
  784: "\u9057\u8FF9\u58C1\u753B\u4E2D\u53E4\u4EE3\u6218\u58EB\u8EAB\u4E0A\u7A7F\u7740\u7684\u76D4\u7532\u662F\u7528\u6756\u5C3E\u9CDE\u7532\u9F99\u7684\u9CDE\u7247\u5236\u6210\u7684\u3002",
  785: "\u64CD\u7EB5\u96F7\u7684\u7F8E\u4E50\u7F8E\u4E50\u7684\u5B88\u62A4\u795E\u3002\u597D\u5947\u5FC3\u65FA\u76DB\uFF0C\u4F1A\u65F6\u4E0D\u65F6\u5728\u4EBA\u4EEC\u9762\u524D\u73B0\u8EAB\u3002",
  786: "\u88AB\u79F0\u4E3A\u5B88\u62A4\u795E\uFF0C\u5374\u517C\u6709\u5929\u771F\u65E0\u90AA\u4E0E\u6B8B\u9177\u7684\u6027\u683C\uFF0C\u88AB\u8A89\u4E3A\u81EA\u7136\u7684\u5316\u8EAB\u3002",
  787: "\u4F1A\u9E23\u54CD\u5C3E\u5DF4\uFF0C\u544A\u77E5\u81EA\u5DF1\u7684\u5C45\u6240\uFF0C\u4EE5\u907F\u514D\u4E0D\u5FC5\u8981\u7684\u6218\u4E89\u3002\u662F\u64CD\u7EB5\u8349\u6728\u7684\u4E4C\u62C9\u4E4C\u62C9\u7684\u5B88\u62A4\u795E\u3002",
  788: "\u88AB\u79F0\u4E3A\u5B88\u62A4\u795E\uFF0C\u4F46\u6709\u65F6\u4F1A\u7ED9\u968F\u4FBF\u9760\u8FD1\u7684\u5BF9\u65B9\u5E26\u53BB\u6050\u6016\u7684\u707E\u96BE\u3002",
  789: "\u6CA1\u6709\u8B66\u6212\u5FC3\u4E14\u597D\u5947\u5FC3\u5F3A\uFF0C\u6240\u4EE5\u7ECF\u5E38\u4F1A\u9047\u5230\u9EBB\u70E6\u3002\u5371\u6025\u65F6\u4F1A\u7528\u77AC\u95F4\u79FB\u52A8\u6765\u9003\u8DD1\u3002",
  790: "\u4EE5\u60CA\u4EBA\u7684\u6C14\u52BF\u5438\u5165\u5927\u6C14\u4E2D\u7684\u5C18\u57C3\uFF0C\u52AA\u529B\u7528\u5185\u6838\u5236\u9020\u7740\u8FDB\u5316\u7684\u80FD\u6E90\u3002",
  791: "\u66FE\u7ECF\u88AB\u79F0\u4E3A\u541E\u98DF\u592A\u9633\u4E4B\u517D\u3002\u80FD\u91CA\u653E\u51FA\u65E0\u5C3D\u7684\u5149\u80FD\u3002",
  792: "\u593A\u8D70\u56DB\u5468\u6240\u6709\u7684\u5149\uFF0C\u81EA\u5DF1\u5219\u53D8\u8EAB\u4E3A\u6EE1\u6708\u7684\u6A21\u6837\uFF0C\u5728\u9ED1\u591C\u4E2D\u6563\u53D1\u51FA\u5149\u8292\u3002",
  793: "\u4ECE\u7A76\u6781\u4E4B\u6D1E\u51FA\u73B0\uFF0C\u6765\u5230\u8FD9\u4E2A\u4E16\u754C\u3002\u597D\u50CF\u4F1A\u5BC4\u751F\u5728\u5B9D\u53EF\u68A6\u6216\u4EBA\u7C7B\u7684\u8EAB\u4E0A\u751F\u5B58\u4E0B\u53BB\u3002",
  794: "\u4F1A\u70AB\u8000\u81A8\u80C0\u5230\u5F02\u5E38\u7A0B\u5EA6\u7684\u808C\u8089\u3002\u662F\u7A76\u6781\u5F02\u517D\u4E2D\u7684\u4E00\u79CD\u3002",
  795: "\u5728\u8FD9\u4E2A\u4E16\u754C\u662F\u5F02\u7C7B\uFF0C\u5F88\u5371\u9669\uFF0C\u4F46\u5728\u5B83\u539F\u672C\u6816\u606F\u7684\u4E16\u754C\uFF0C\u597D\u50CF\u53EA\u662F\u5BFB\u5E38\u80FD\u89C1\u7684\u751F\u7269\u3002",
  796: "\u88AB\u79F0\u4E3A\u7A76\u6781\u5F02\u517D\u3002\u4E5F\u6709\u50CF\u6811\u6728\u4E00\u6837\u5C06\u624B\u811A\u63D2\u5165\u5730\u9762\u540E\u4E00\u52A8\u4E0D\u52A8\u7684\u3002",
  797: "\u5728\u8FD9\u4E2A\u4E16\u754C\u662F\u5F02\u7C7B\uFF0C\u5F88\u5371\u9669\uFF0C\u4F46\u5728\u5B83\u539F\u672C\u6816\u606F\u7684\u4E16\u754C\uFF0C\u597D\u50CF\u53EA\u662F\u5BFB\u5E38\u80FD\u89C1\u7684\u751F\u7269\u3002",
  798: "\u5728\u8FD9\u4E2A\u4E16\u754C\u662F\u5F02\u7C7B\uFF0C\u5F88\u5371\u9669\uFF0C\u4F46\u5728\u5B83\u539F\u672C\u6816\u606F\u7684\u4E16\u754C\uFF0C\u597D\u50CF\u53EA\u662F\u5BFB\u5E38\u80FD\u89C1\u7684\u751F\u7269\u3002",
  799: "\u88AB\u79F0\u4E3A\u7A76\u6781\u5F02\u517D\u7684\u672A\u77E5\u751F\u547D\u3002\u4E0D\u77E5\u662F\u4E0D\u662F\u7ECF\u5E38\u89C9\u5F97\u809A\u5B50\u997F\uFF0C\u4E00\u76F4\u90FD\u5728\u5403\u7740\u4EC0\u4E48\u4E1C\u897F\u3002",
  800: "\u4E3A\u751F\u5B58\u800C\u53D1\u72C2\u822C\u5730\u5BFB\u627E\u7740\u5149\u3002\u4F1A\u53D1\u5C04\u51FA\u6FC0\u5149\uFF0C\u5C06\u6240\u6709\u4E1C\u897F\u5207\u6210\u788E\u7247\u3002",
  801: "\u5927\u7EA6\uFF15\uFF10\uFF10\u5E74\u524D\u7531\u79D1\u5B66\u5BB6\u5236\u4F5C\u800C\u6210\u3002\u88AB\u79F0\u4E3A\u9B42\u5FC3\u7684\u90E8\u5206\u662F\u5B83\u7684\u672C\u4F53\u3002",
  802: "\u62E5\u6709\u6F5C\u5165\u4E00\u5207\u5F71\u5B50\u91CC\u7684\u80FD\u529B\uFF0C\u6240\u4EE5\u5728\u5F88\u957F\u4E00\u6BB5\u65F6\u95F4\u91CC\u90FD\u6CA1\u6709\u4EFB\u4F55\u4EBA\u53D1\u73B0\u5B83\u3002",
  803: "\u6816\u606F\u5728\u5F02\u4E16\u754C\u7684\u7A76\u6781\u5F02\u517D\u3002\u4F1A\u4ECE\u5934\u90E8\u7684\u6BD2\u9488\u671D\u5BF9\u624B\u55B7\u51FA\u6BD2\u6DB2\uFF0C\u54AF\u54AF\u54AF\u5927\u7B11\u3002",
  804: "\u7A76\u6781\u5F02\u517D\u4E2D\u7684\u4E00\u79CD\u3002\u4F1A\u4ECE\u6BD2\u9488\u53D1\u5C04\u51FA\u9ECF\u6027\u5F88\u5927\u53C8\u53D1\u5149\u7684\u6BD2\u6DB2\u3002",
  805: "\u50CF\u662F\u7A76\u6781\u5F02\u517D\u7684\u8C1C\u4E00\u822C\u7684\u751F\u547D\u4F53\u3002\u7A81\u7136\u52A8\u8D77\u6765\u5E76\u5C55\u5F00\u88AD\u51FB\u7684\u77F3\u5899\uFF0C\u6B63\u8EAB\u5C31\u662F\u8FD9\u5BB6\u4F19\u3002",
  806: "\u4ECE\u7A76\u6781\u4E4B\u6D1E\u91CC\u51FA\u73B0\u7684\u7A76\u6781\u5F02\u517D\u3002\u7528\u7206\u70B8\u5413\u552C\u5BF9\u624B\uFF0C\u8D81\u90A3\u7A7A\u5F53\u593A\u8D70\u5BF9\u65B9\u7684\u751F\u547D\u6C14\u606F\u3002",
  807: "\u4ECE\u624B\u811A\u7684\u8089\u7403\u653E\u7535\u3002\u5F53\u6377\u62C9\u5965\u62C9\u5954\u9A70\u800C\u8FC7\u65F6\uFF0C\u5468\u56F4\u5C06\u5145\u65A5\u7740\u7535\u95EA\u96F7\u9E23\uFF0C",
  808: "\u7F8E\u5F55\u5766\u4EEC\u867D\u7136\u805A\u5728\u4E00\u8D77\u751F\u6D3B\uFF0C\u4F46\u5F53\u65F6\u673A\u5230\u6765\uFF0C\u4F1A\u7531\u6700\u5F3A\u7684\u90A3\uFF11\u53EA\u5438\u6536\u5176\u4ED6\u7684\u4F19\u4F34\u6765\u8FDB\u5316\u3002",
  809: "\u7F8E\u5F55\u6885\u5854\u5229\u7528\u79BB\u5FC3\u529B\u5E26\u52A8\u6C89\u91CD\u7684\u87BA\u5E3D\u6325\u51FA\u7684\u62F3\u51FB\u88AB\u8BA4\u4E3A\u662F\u5B9D\u53EF\u68A6\u754C\u4E4B\u6700\u3002",
  810: "\u4F1A\u7528\u6728\u68D2\u8FDE\u7EED\u51FB\u6253\u6765\u653B\u51FB\u3002\u5728\u4EE5\u98DE\u5FEB\u7684\u901F\u5EA6\u51FB\u6253\u7684\u540C\u65F6\uFF0C\u60C5\u7EEA\u4E5F\u4F1A\u53D8\u5F97\u8D8A\u6765\u8D8A\u9AD8\u6DA8\u3002",
  811: "\u6253\u7740\u6FC0\u70C8\u7684\u8282\u62CD\u6218\u6597\u65F6\uFF0C\u7531\u4E8E\u8FC7\u4E8E\u5FD8\u6211\uFF0C\u751A\u81F3\u4E0D\u4F1A\u610F\u8BC6\u5230\u81EA\u5DF1\u5DF2\u7ECF\u628A\u5BF9\u624B\u6253\u660F\u4E86\u3002",
  812: "\u6253\u9F13\u6280\u5DE7\u6700\u9AD8\u8D85\u7684\u90A3\u4E00\u53EA\u4F1A\u6210\u4E3A\u9996\u9886\u3002\u6027\u60C5\u6E29\u548C\uFF0C\u91CD\u89C6\u65CF\u7FA4\u7684\u548C\u8C10\u76F8\u5904\u3002",
  813: "\u4E00\u65E6\u505A\u597D\u4E86\u6218\u6597\u7684\u51C6\u5907\uFF0C\u5B83\u9F3B\u5934\u4E0A\u548C\u811A\u5E95\u7684\u8089\u7403\u5C31\u4F1A\u53D1\u51FA\u6781\u5EA6\u7684\u9AD8\u6E29\u3002",
  814: "\u4F1A\u7528\u811A\u628A\u6811\u679C\u4ECE\u6811\u6728\u4E0A\u8E22\u843D\uFF0C\u7528\u6765\u7EC3\u4E60\u98A0\u7403\uFF0C\u501F\u6B64\u953B\u70BC\u81EA\u5DF1\u7684\u811A\u6CD5\u3002",
  815: "\u62E5\u6709\u719F\u7EC3\u7684\u8FDB\u653B\u548C\u9632\u5B88\u6280\u5DE7\u3002\u53EA\u8981\u5F97\u5230\u58F0\u63F4\u5C31\u4F1A\u66F4\u6709\u51B2\u52B2\uFF0C\u4F46\u6709\u65F6\u4F1A\u4E3A\u4E86\u51FA\u98CE\u5934\u800C\u5F04\u5DE7\u6210\u62D9\u3002",
  816: "\u76AE\u80A4\u5728\u6E7F\u6389\u65F6\u4F1A\u53D8\u8272\uFF0C\u4EFF\u4F5B\u50CF\u662F\u9690\u8EAB\u4E86\u4E00\u6837\uFF0C\u8C01\u90FD\u770B\u4E0D\u89C1\u5B83\u7684\u8EAB\u5F71\u3002",
  817: "\u5934\u8111\u806A\u660E\u4F46\u662F\u6015\u9EBB\u70E6\u3002\u4E3A\u4E86\u4E0D\u8BA9\u654C\u4EBA\u63A5\u8FD1\u81EA\u5DF1\u7684\u5730\u76D8\uFF0C\u5728\u5404\u4E2A\u5730\u65B9\u90FD\u8BBE\u4E0B\u4E86\u9677\u9631\u3002",
  818: "\u80FD\u4ECE\u6307\u5C16\u5C04\u51FA\u901F\u5EA6\u9AD8\u8FBE\uFF13\u9A6C\u8D6B\u7684\u6C34\u67AA\u3002\u5B83\u7684\u77AC\u819C\u80FD\u5E2E\u52A9\u5B83\u770B\u7A7F\u654C\u4EBA\u7684\u5F31\u70B9\uFF0C\u51C6\u786E\u5730\u51FB\u4E2D\u8981\u5BB3\u3002",
  819: "\u7531\u4E8E\u5B83\u65E0\u8BBA\u4F55\u65F6\u90FD\u5728\u5403\u6811\u679C\uFF0C\u4F7F\u5F97\u5B83\u6BD4\u5916\u8868\u770B\u8D77\u6765\u8FD8\u8981\u987D\u5F3A\u3002\u4F1A\u51FA\u73B0\u5728\u7530\u5730\u91CC\u5BFB\u627E\u6811\u679C\u3002",
  820: "\u65E0\u8BBA\u591A\u4E48\u575A\u786C\u7684\u6811\u679C\u58F3\u90FD\u80FD\u7528\u5F15\u4EE5\u4E3A\u50B2\u7684\u5927\u7259\u54AC\u788E\u3002\u5728\u4F3D\u52D2\u5C14\u662F\u5F88\u5E38\u89C1\u7684\u5B9D\u53EF\u68A6\u3002",
  821: "\u5A07\u5C0F\u7684\u4F53\u578B\u8BA9\u5B83\u80FD\u654F\u6377\u5730\u98DE\u7FD4\u3002\u5229\u7528\u653B\u5176\u4E0D\u5907\u7684\u6218\u6CD5\u5C06\u4F53\u578B\u5DE8\u5927\u7684\u5BF9\u624B\u73A9\u5F04\u4E8E\u80A1\u638C\u4E4B\u95F4\u3002",
  822: "\u7ECF\u5386\u65E0\u6570\u6B21\u8270\u96BE\u7684\u6218\u6597\u540E\uFF0C\u5B83\u5B66\u4F1A\u4E86\u8BE5\u5982\u4F55\u6B63\u786E\u5730\u5224\u65AD\u654C\u4EBA\u7684\u529B\u91CF\u3002",
  823: "\u62E5\u6709\u4F18\u79C0\u98DE\u884C\u80FD\u529B\u548C\u6781\u5EA6\u806A\u660E\u5934\u8111\u7684\u5B83\u5728\u4F3D\u52D2\u5C14\u5730\u533A\u4ECE\u4E8B\u98DE\u7FD4\u51FA\u79DF\u8F66\u7684\u5DE5\u4F5C\u3002",
  824: "\u7ECF\u5E38\u51FA\u73B0\u5728\u7530\u5730\u91CC\u7684\u5B9D\u53EF\u68A6\u3002\u4F1A\u901A\u8FC7\u957F\u5728\u8EAB\u4F53\u4E0A\u7684\u6BDB\u6765\u611F\u5E94\u5468\u56F4\u53D1\u751F\u7684\u4E8B\u3002",
  825: "\u6B63\u5728\u58F3\u91CC\u6210\u957F\u7740\u3002\u7528\u7CBE\u795E\u529B\u91CF\u638C\u63E1\u5916\u754C\u7684\u72B6\u51B5\uFF0C\u505A\u597D\u8FDB\u5316\u7684\u51C6\u5907\u3002",
  826: "\u91CA\u653E\u51FA\u7CBE\u795E\u529B\u91CF\u6765\u8C03\u67E5\u5468\u56F4\u7684\u60C5\u51B5\u3002\u5B83\u7684\u4FA6\u6D4B\u8303\u56F4\u751A\u81F3\u53EF\u4EE5\u8FBE\u5230\u65B9\u5706\uFF11\uFF10\u516C\u91CC\u3002",
  827: "\u6027\u683C\u8C28\u614E\u4E14\u72E1\u733E\u3002\u5728\u5077\u76D7\u98DF\u7269\u9003\u8D70\u7684\u65F6\u5019\u4F1A\u7528\u5C3E\u5DF4\u64E6\u6389\u81EA\u5DF1\u7684\u8DB3\u8FF9\u3002",
  828: "\u9760\u7740\u8F7B\u76C8\u7684\u8EAB\u4F53\u548C\u9510\u5229\u7684\u722A\u5B50\u5230\u5904\u53BB\u5077\u98DF\u7269\u548C\u86CB\u3002\u9010\u7535\u72AC\u662F\u5B83\u7684\u5929\u654C\u3002",
  829: "\u4F1A\u968F\u7740\u5FAE\u98CE\u4E00\u8FB9\u8F6C\u5708\u5708\u4E00\u8FB9\u6109\u5FEB\u5730\u5531\u6B4C\u3002\u8BB8\u591A\u4EBA\u56E0\u4E3A\u559C\u6B22\u8FD9\u53EF\u7231\u7684\u6A21\u6837\u800C\u57F9\u80B2\u5B83\u3002",
  830: "\u7528\u5B83\u5934\u4E0A\u7684\u68C9\u7D6E\u5236\u6210\u7684\u7EBF\u6709\u7740\u5341\u5206\u7F8E\u4E3D\u52A8\u4EBA\u7684\u5149\u6CFD\uFF0C\u662F\u4F3D\u52D2\u5C14\u5730\u533A\u7684\u540D\u4EA7\u3002",
  831: "\u8981\u662F\u8EAB\u4E0A\u7684\u6BDB\u957F\u5F97\u592A\u957F\u5C31\u4F1A\u4E0D\u80FD\u52A8\u5F39\u3002\u7528\u6BDB\u8FAB\u7F8A\u7684\u4F53\u6BDB\u7EC7\u6210\u7684\u5E03\u7ED3\u5B9E\u5F97\u8BA9\u4EBA\u5403\u60CA\u3002",
  832: "\u957F\u5F97\u957F\u957F\u7684\u89D2\u662F\u4E3A\u4E86\u5411\u5F02\u6027\u6C42\u7231\u800C\u5B58\u5728\u7684\u3002\u5B83\u4ECE\u4E0D\u4F1A\u628A\u89D2\u5F53\u505A\u6B66\u5668\u3002",
  833: "\u4F1A\u7528\u5934\u4E0A\u786C\u5982\u5CA9\u77F3\u7684\u89D2\u653B\u51FB\u654C\u4EBA\u3002\u8D81\u5176\u4E0D\u5907\u4E4B\u65F6\u5927\u53E3\u54AC\u4F4F\u5BF9\u65B9\uFF0C\u4E00\u65E6\u54AC\u4F4F\u4FBF\u518D\u4E5F\u4E0D\u4F1A\u677E\u53E3\u3002",
  834: "\u9888\u90E8\u53EF\u4EE5\u4F38\u7F29\u3002\u80FD\u4ECE\u8FDC\u5904\u8FC5\u901F\u4F38\u957F\u9888\u90E8\uFF0C\u7528\u9510\u5229\u7684\u7259\u9F7F\u89E3\u51B3\u5BF9\u624B\u3002",
  835: "\u56E0\u4E3A\u60F3\u8981\u5F97\u5230\u96F6\u98DF\u800C\u5E2E\u52A9\u4EBA\u7C7B\u5DE5\u4F5C\u7684\u8D2A\u5403\u9B3C\u3002\u603B\u662F\u5E26\u7740\u7535\u706B\u82B1\u8DD1\u6765\u8DD1\u53BB\u3002",
  836: "\u7535\u529B\u589E\u5F3A\u4E86\u5B83\u7684\u811A\u529B\u3002\u5F53\u4EE5\u6700\u9AD8\u901F\u5EA6\u5954\u8DD1\u65F6\uFF0C\u65F6\u901F\u53EF\u4EE5\u8F7B\u6613\u8D85\u8FC7\uFF19\uFF10\u516C\u91CC\u3002",
  837: "\u5728\u6EE1\u662F\u5CA9\u77F3\u7684\u5D0E\u5C96\u4E4B\u8DEF\u4E0A\u4E5F\u80FD\u50CF\u72EC\u8F6E\u8F66\u90A3\u6837\u81EA\u5728\u79FB\u52A8\u3002\u9760\u71C3\u70E7\u7164\u70AD\u7EF4\u6301\u751F\u547D\u3002",
  838: "\u80FD\u901A\u8FC7\u9AD8\u901F\u65CB\u8F6C\u81EA\u5DF1\u7684\u811A\uFF0C\u4EE5\uFF13\uFF10\u516C\u91CC\u7684\u65F6\u901F\u5954\u8DD1\u3002\u80FD\u55B7\u51FA\uFF11\uFF10\uFF10\uFF10\u5EA6\u7684\u706B\u7130\u3002",
  839: "\u8FDB\u5165\u6218\u6597\u72B6\u6001\u540E\uFF0C\u5B83\u4F1A\u628A\u7164\u70AD\u5C71\u71C3\u70E7\u5F97\u901A\u7EA2\uFF0C\u98DE\u6492\u706B\u82B1\u6765\u70E7\u7126\u56DB\u5468\u3002",
  840: "\u4E00\u51FA\u751F\u5C31\u8EB2\u8FDB\u4E86\u82F9\u679C\u4E2D\u3002\u4E00\u8FB9\u5403\u679C\u8089\u4E00\u8FB9\u6210\u957F\u3002\u8FDB\u5316\u65B9\u5411\u56E0\u82F9\u679C\u7684\u5473\u9053\u800C\u5B9A\u3002",
  841: "\u4F1A\u7528\u82F9\u679C\u76AE\u7684\u7FC5\u8180\u98DE\u7FD4\uFF0C\u5E76\u5410\u51FA\u5F3A\u9178\u6027\u7684\u553E\u6DB2\u3002\u53EF\u4EE5\u53D8\u6210\u82F9\u679C\u7684\u5F62\u72B6\u3002",
  842: "\u8EAB\u4F53\u88AB\u751C\u751C\u7684\u871C\u6C41\u5305\u88F9\uFF0C\u80CC\u90E8\u7684\u76AE\u5C24\u5176\u7518\u751C\uFF0C\u8FC7\u53BB\u66FE\u7ECF\u662F\u5C0F\u5B69\u7684\u96F6\u98DF\u3002",
  843: "\u4F1A\u4ECE\u9F3B\u5B54\u55B7\u5C04\u51FA\u6C99\u5B50\uFF0C\u8D81\u654C\u4EBA\u770B\u4E0D\u6E05\u7684\u65F6\u5019\u8EB2\u8FDB\u5730\u5E95\u4E0B\u85CF\u8EAB\u3002",
  844: "\u5B83\u4E4B\u6240\u4EE5\u4F1A\u4EE5\u72EC\u7279\u7684\u65B9\u5F0F\u76D8\u7ED5\u81EA\u5DF1\u7684\u8EAB\u4F53\uFF0C\u662F\u4E3A\u4E86\u80FD\u66F4\u9AD8\u6548\u5730\u55B7\u5C04\u7802\u56CA\u4E2D\u7684\u6C99\u5B50\u3002",
  845: "\u975E\u5E38\u8D2A\u5403\uFF0C\u4F1A\u628A\u523A\u68AD\u9C7C\u6574\u53EA\u541E\u8FDB\u5634\u91CC\u3002\u5076\u5C14\u4E5F\u4F1A\u641E\u9519\u5BF9\u8C61\u53BB\u54AC\u5176\u4ED6\u7684\u5B9D\u53EF\u68A6\u3002",
  846: "\u5403\u9971\u4E86\u4E4B\u540E\u52A8\u4F5C\u4F1A\u53D8\u5F97\u6781\u5EA6\u8FDF\u7F13\uFF0C\u4E8E\u662F\u5C31\u88AB\u53E4\u6708\u9E1F\u6574\u53EA\u541E\u4E86\u4E0B\u53BB\u3002",
  847: "\u4F1A\u65CB\u8F6C\u7740\u81EA\u5DF1\u7684\u5C3E\u9CCD\u4E00\u53E3\u6C14\u7A81\u51FB\u3002\u80FD\u591F\u4EE5\u8D85\u8FC7 \uFF11\uFF10\uFF10\u8282\u7684\u901F\u5EA6\u8D2F\u7A7F\u730E\u7269\u3002",
  848: "\u901A\u8FC7\u8BA9\u81EA\u8EAB\u7684\u6BD2\u7D20\u4EA7\u751F\u5316\u5B66\u53CD\u5E94\u6765\u53D1\u7535\u3002\u7535\u529B\u867D\u7136\u5F31\uFF0C\u5374\u80FD\u9020\u6210\u9EBB\u75F9\u3002",
  849: "\u6C14\u52BF\u6C79\u6C79\u7684\u6025\u6027\u5B50\u3002\u4F1A\u5927\u53E3\u559D\u4E0B\u6D51\u6D4A\u7684\u6C34\uFF0C\u5438\u6536\u5176\u4E2D\u6240\u542B\u7684\u6BD2\u7D20\u3002",
  850: "\u4F1A\u7528\u6EDA\u70EB\u7684\u8EAB\u4F53\u52D2\u7D27\u730E\u7269\uFF0C\u7B49\u5230\u70E4\u5F97\u6070\u5230\u597D\u5904\u4E4B\u65F6\uFF0C\u5C31\u628A\u5B83\u4EEC\u5927\u53E3\u5927\u53E3\u5730\u5403\u6389\u3002",
  851: "\u6027\u683C\u6781\u5177\u653B\u51FB\u6027\u3002\u5371\u9669\u7684\u4E0D\u53EA\u662F\u5B83\u70E7\u70EB\u7684\u8EAB\u4F53\uFF0C\u5927\u5927\u7684\u7360\u7259\u4E5F\u9510\u5229\u65E0\u6BD4\u3002",
  852: "\u667A\u5546\u5927\u81F4\u76F8\u5F53\u4E8E\uFF13\u5C81\u7684\u513F\u7AE5\u3002\u867D\u7136\u89E6\u624B\u7ECF\u5E38\u65AD\u6389\uFF0C\u4F46\u56E0\u4E3A\u80FD\u518D\u751F\uFF0C\u6240\u4EE5\u5B83\u5E76\u4E0D\u5728\u610F\u3002",
  853: "\u4F1A\u4E3A\u4E86\u8BD5\u81EA\u5DF1\u7684\u8EAB\u624B\u800C\u767B\u4E0A\u9646\u5730\u5BFB\u627E\u5BF9\u624B\u3002\u6218\u6597\u7ED3\u675F\u540E\u5C31\u4F1A\u56DE\u5230\u6D77\u91CC\u3002",
  854: "\u88AB\u5B83\u5F53\u6210\u4F4F\u5904\u7684\u8336\u676F\u662F\u6709\u540D\u7684\u53E4\u8463\u9910\u5177\u3002\u5E02\u9762\u4E0A\u6709\u5F88\u591A\u8D5D\u54C1\u3002",
  855: "\u6BCF\u5F53\u53D1\u73B0\u559D\u5269\u7684\u7EA2\u8336\uFF0C\u5B83\u5C31\u4F1A\u628A\u81EA\u5DF1\u7684\u8EAB\u4F53\u5012\u8FDB\u53BB\uFF0C\u8BA9\u90A3\u58F6\u7EA2\u8336\u53D8\u6210\u6016\u601D\u58F6\u3002",
  856: "\u559C\u6B22\u6CA1\u6709\u4EBA\u70DF\u7684\u5730\u65B9\u3002\u4E00\u65E6\u611F\u89C9\u5230\u5F3A\u70C8\u7684\u611F\u60C5\uFF0C\u5C31\u4F1A\u4E00\u6E9C\u70DF\u5730\u9003\u8D70\u3002",
  857: "\u4F1A\u7528\u5934\u4E0A\u7684\u8FAB\u5B50\u653B\u51FB\u5BF9\u624B\uFF0C\u8BA9\u5BF9\u65B9\u5B89\u9759\u4E0B\u6765\u3002\u7834\u574F\u529B\u5F3A\u5230\u80FD\u4E00\u51FB\uFF2B\uFF2F\u804C\u4E1A\u62F3\u51FB\u624B\u3002",
  858: "\u53C8\u88AB\u79F0\u4E3A\u68EE\u6797\u9B54\u5973\u3002\u5982\u679C\u6709\u4EBA\u5927\u5435\u5927\u95F9\uFF0C\u53EF\u80FD\u4F1A\u88AB\u5B83\u7528\u89E6\u624B\u4E0A\u7684\u722A\u5B50\u6495\u788E\u3002",
  859: "\u4E0D\u4F46\u4F1A\u6E9C\u8FDB\u6C11\u5B85\u5077\u76D7\uFF0C\u8FD8\u4F1A\u5438\u6536\u4EBA\u4EEC\u6094\u6068\u65F6\u7684\u8D1F\u9762\u80FD\u91CF\u3002",
  860: "\u559C\u6B22\u52A8\u6B6A\u8111\u7B4B\uFF0C\u628A\u4EBA\u4EEC\u5F15\u8BF1\u5230\u6DF1\u591C\u7684\u68EE\u6797\u4E2D\u3002\u4F3C\u4E4E\u62E5\u6709\u57F9\u80B2\u519C\u4F5C\u7269\u7684\u80FD\u529B\u3002",
  861: "\u6BDB\u53D1\u80FD\u53D1\u6325\u808C\u8089\u7EA4\u7EF4\u822C\u7684\u4F5C\u7528\u3002\u4F38\u5C55\u5F00\u6765\u65F6\u4F1A\u50CF\u89E6\u624B\u90A3\u6837\u628A\u5BF9\u624B\u7F20\u7ED5\u8D77\u6765\u3002",
  862: "\u5728\u4E0D\u65AD\u7684\u6597\u4E89\u4E2D\u5F97\u5230\u4E86\u8FDB\u5316\u3002\u5B83\u4EA4\u53C9\u7740\u53CC\u81C2\u53D1\u51FA\u7684\u6012\u543C\u80FD\u8BA9\u4E00\u5207\u5BF9\u624B\u90FD\u4E3A\u4E4B\u80C6\u602F\u3002",
  863: "\u5728\u65E5\u590D\u4E00\u65E5\u7684\u6218\u6597\u4E2D\u5F97\u4EE5\u8FDB\u5316\u3002\u8FDB\u5316\u7684\u7ED3\u679C\u662F\u90A3\u5371\u9669\u7684\u6307\u7532\uFF0C\u7559\u957F\u540E\u80FD\u5F53\u4F5C\u77ED\u5251\u6765\u7528\u3002",
  864: "\u4E00\u5B9A\u8981\u5C0F\u5FC3\u5B83\u90A3\u5305\u8986\u7740\u7075\u9B42\u7684\u7075\u4F53\u3002\u5982\u679C\u89E6\u6478\u5230\uFF0C\u5C31\u4F1A\u50CF\u77F3\u5934\u4E00\u6837\u52A8\u5F39\u4E0D\u5F97\u3002",
  865: "\u4F1A\u7528\u575A\u786C\u7684\u8471\u53F6\u62B5\u6321\u653B\u51FB\uFF0C\u63A5\u7740\u7528\u950B\u5229\u7684\u830E\u53CD\u51FB\u3002\u5B83\u7684\u8471\u65E2\u662F\u6B66\u5668\u4E5F\u662F\u98DF\u6750\u3002",
  866: "\u5E7D\u9ED8\u7684\u52A8\u4F5C\u4F7F\u5B83\u83B7\u5F97\u4E86\u4F17\u4EBA\u7684\u559C\u7231\u3002\u80FD\u4ECE\u8179\u90E8\u7684\u56FE\u6848\u91CA\u653E\u51FA\u7CBE\u795E\u529B\u91CF\u3002",
  867: "\u7EDD\u5BF9\u4E0D\u80FD\u89E6\u6478\u5B83\u5F71\u5B50\u822C\u7684\u8EAB\u4F53\uFF0C\u5426\u5219\u5B83\u4F1A\u8BA9\u4F60\u770B\u5230\u5370\u523B\u5728\u5B83\u753B\u4E2D\u7684\u6050\u6016\u8BB0\u5FC6\u3002",
  868: "\u636E\u8BF4\u6709\u5C0F\u4ED9\u5976\u73B0\u8EAB\u8FC7\u7684\u86CB\u7CD5\u5E97\u4FDD\u8BC1\u80FD\u751F\u610F\u5174\u9686\u3002",
  869: "\u5F53\u5B83\u611F\u5230\u5E78\u798F\u7684\u65F6\u5019\uFF0C\u624B\u4E2D\u4EA7\u751F\u51FA\u7684\u9C9C\u5976\u6CB9\u4F1A\u53D8\u5F97\u66F4\u52A0\u9999\u6D53\u751C\u7F8E\u3002",
  870: "\uFF16\u53EA\u4E3A\u4E00\u4F53\u7684\u5B9D\u53EF\u68A6\u3002\u60EF\u4E8E\u56E2\u961F\u884C\u52A8\uFF0C\u4F1A\u4E00\u8FB9\u53D8\u6362\u9635\u5F62\u4E00\u8FB9\u6218\u6597\u3002",
  871: "\u6BCF\u6839\u523A\u91CC\u90FD\u50A8\u5B58\u7740\u7535\u529B\u3002\u5373\u4F7F\u662F\u6298\u65AD\u7684\u523A\u4E5F\u81F3\u5C11\u80FD\u8FDE\u7EED\u653E\u7535\uFF13\u5C0F\u65F6\u3002",
  872: "\u4F1A\u5403\u5730\u9762\u4E0A\u7684\u79EF\u96EA\u3002\u5403\u5F97\u8D8A\u591A\uFF0C\u80CC\u4E0A\u7684\u523A\u5C31\u4F1A\u957F\u5F97\u8D8A\u633A\u62D4\u3002",
  873: "\u7EDD\u4E0D\u653E\u8FC7\u7834\u574F\u5C71\u91CE\u73AF\u5883\u7684\u4EBA\u3002\u4F1A\u7528\u51B0\u51B7\u7684\u7FC5\u8180\u56DB\u5904\u98DE\u7FD4\uFF0C\u5236\u9020\u51FA\u66B4\u98CE\u96EA\u6765\u60E9\u7F5A\u4ED6\u4EEC\u3002",
  874: "\u6BCF\u5E74\u4F1A\u6709\u4E00\u5929\uFF0C\u5B83\u4EEC\u4F1A\u5728\u7279\u5B9A\u7684\u65F6\u95F4\u7A81\u7136\u51FA\u73B0\uFF0C\u805A\u96C6\u5728\u4E00\u8D77\u6392\u6210\u4E00\u4E2A\u5708\u3002",
  875: "\u65E0\u8BBA\u4F55\u65F6\u90FD\u7528\u51B0\u5757\u51B0\u9547\u7740\u81EA\u5DF1\u6015\u70ED\u7684\u8138\u3002\u4F1A\u628A\u5934\u9876\u4E0A\u7684\u6BDB\u5782\u5230\u6D77\u91CC\u9493\u98DF\u7269\u5403\u3002",
  876: "\u80FD\u901A\u8FC7\u81EA\u5DF1\u7684\u89D2\u53BB\u611F\u53D7\u9644\u8FD1\u751F\u7269\u7684\u60C5\u611F\u3002\u6B63\u9762\u60C5\u7EEA\u662F\u5B83\u7684\u80FD\u91CF\u4E4B\u6E90\u3002",
  877: "\u65E0\u8BBA\u600E\u4E48\u5403\u90FD\u4F1A\u9A6C\u4E0A\u809A\u5B50\u997F\u3002\u5341\u5206\u73CD\u7231\u81EA\u5DF1\u7528\u7535\u70D8\u70E4\u8FC7\u7684\u79CD\u5B50\uFF0C\u968F\u65F6\u90FD\u5E26\u5728\u8EAB\u4E0A\u3002",
  878: "\u64C5\u957F\u9700\u8981\u529B\u6C14\u7684\u5DE5\u4F5C\u3002\u94DC\u8D28\u7684\u8EAB\u4F53\u4F1A\u56E0\u96E8\u6C34\u800C\u751F\u9508\uFF0C\u8F6C\u53D8\u6210\u9C9C\u8273\u7684\u7EFF\u8272\u3002",
  879: "\u7FA4\u5C45\u7684\u5B9D\u53EF\u68A6\u3002\u9F3B\u5B50\u7684\u63E1\u529B\u5341\u5206\u5F3A\u52B2\uFF0C\u751A\u81F3\u80FD\u628A\u5927\u77F3\u5934\u5F04\u5F97\u7C89\u788E\u3002",
  880: "\u4F1A\u7528\u5C3E\u90E8\u7ED3\u5B9E\u7684\u808C\u8089\u53D1\u7535\u3002\u4E0E\u4E0B\u534A\u8EAB\u76F8\u6BD4\uFF0C\u4E0A\u534A\u8EAB\u771F\u7684\u592A\u5C0F\u4E86\u3002",
  881: "\u66FE\u7ECF\u751F\u6D3B\u5728\u53E4\u4EE3\u7684\u6D77\u8FB9\uFF0C\u80FD\u7528\u8EAB\u4F53\u7684\u51B0\u6765\u4FDD\u5B58\u98DF\u7269\uFF0C\u4F46\u7531\u4E8E\u52A8\u4F5C\u592A\u8FDF\u7F13\u800C\u706D\u7EDD\u4E86\u3002",
  882: "\u867D\u7136\u80FD\u7528\u81EA\u8C6A\u7684\u811A\u529B\u4EE5\uFF16\uFF10\u516C\u91CC\u7684\u65F6\u901F\u5954\u8DD1\uFF0C\u4F46\u662F\u53EA\u80FD\u5728\u6C34\u4E2D\u547C\u5438\u3002",
  883: "\u9762\u90E8\u7684\u76AE\u80A4\u65E0\u8BBA\u53D7\u5230\u4EC0\u4E48\u653B\u51FB\u90FD\u4E0D\u4F1A\u53D7\u4F24\uFF0C\u4F46\u7531\u4E8E\u547C\u5438\u8D77\u6765\u4E0D\u65B9\u4FBF\u800C\u706D\u7EDD\u4E86\u3002",
  884: "\u7531\u7279\u6B8A\u91D1\u5C5E\u6784\u6210\u7684\u8EAB\u4F53\u5341\u5206\u8F7B\u76C8\uFF0C\u80FD\u591F\u7075\u6D3B\u5730\u6D3B\u52A8\u3002\u4E0D\u559C\u6B22\u4E0B\u96E8\uFF0C\u6240\u4EE5\u4F4F\u5728\u6D1E\u7A9F\u91CC\u3002",
  885: "\u867D\u7136\u5355\u72EC\uFF11\u53EA\u5F31\u5F97\u751A\u81F3\u654C\u4E0D\u8FC7\u5C0F\u5B69\uFF0C\u4F46\u4F1A\u548C\u4F19\u4F34\u5408\u4F5C\u4E00\u8D77\u953B\u70BC\uFF0C\u901A\u8FC7\u8FDB\u5316\u800C\u53D8\u5F97\u66F4\u5F3A\u3002",
  886: "\u8981\u662F\u6CA1\u8BA9\u81EA\u5DF1\u5728\u7167\u987E\u7684\u591A\u9F99\u6885\u897F\u4E9A\u4E58\u5728\u5934\u4E0A\u5C31\u9759\u4E0D\u4E0B\u5FC3\u6765\uFF0C\u751A\u81F3\u4F1A\u56E0\u6B64\u8BD5\u56FE\u628A\u522B\u7684\u5B9D\u53EF\u68A6\u653E\u5230\u5934\u4E0A\u3002",
  887: "\u5B83\u89D2\u91CC\u7684\u591A\u9F99\u6885\u897F\u4E9A\u4F3C\u4E4E\u6EE1\u5FC3\u671F\u5F85\u7740\u80FD\u88AB\u4EE5\u97F3\u901F\u53D1\u5C04\u51FA\u53BB\u3002",
  888: "\u8FD9\u53EA\u5B9D\u53EF\u68A6\u88AB\u8BA4\u4E3A\u662F\u6C89\u7761\u5DF2\u4E45\u7684\u85CF\u739B\u7136\u7279\u7684\u59D0\u59D0\uFF0C\u4E5F\u6709\u4EBA\u8BA4\u4E3A\u5B83\u4EEC\u4E4B\u95F4\u662F\u52B2\u654C\u5173\u7CFB\u3002",
  889: "\u4EE5\u77F3\u50CF\u822C\u7684\u59FF\u6001\u9677\u5165\u957F\u4E45\u6C89\u7720\u7684\u5B9D\u53EF\u68A6\u3002\u51E0\u4E4E\u5C31\u8981\u88AB\u4EBA\u4EEC\u6240\u9057\u5FD8\u3002",
  890: "\u6765\u81EA\u4E8E\uFF12\u4E07\u5E74\u524D\u5760\u843D\u5230\u5730\u4E0A\u7684\u9668\u77F3\u4E4B\u4E2D\u3002\u4F3C\u4E4E\u4E0E\u6781\u5DE8\u5316\u4E4B\u8C1C\u6709\u6240\u5173\u8054\u3002",
  891: "\u62C9\u7D27\u5934\u4E0A\u53C8\u767D\u53C8\u957F\u7684\u4F53\u6BDB\uFF0C\u5C31\u4F1A\u53D8\u5F97\u6597\u6C14\u52BF\u9AD8\u6602\uFF0C\u5E76\u4ECE\u4E39\u7530\u6D8C\u51FA\u529B\u91CF\u3002",
  892: "\u751F\u6D3B\u5728\u9065\u8FDC\u5730\u533A\u7684\u5C71\u5CB3\u5730\u5E26\u3002\u901A\u8FC7\u5728\u65AD\u5D16\u7EDD\u58C1\u4E0A\u5954\u8DD1\u6765\u953B\u70BC\u8170\u817F\uFF0C\u78E8\u70BC\u62DB\u5F0F\u3002",
  893: "\u957F\u5728\u8EAB\u4E0A\u7684\u85E4\u8513\u65AD\u6389\u4E4B\u540E\u4F1A\u53D8\u6210\u571F\u58E4\u7684\u517B\u5206\uFF0C\u5E2E\u52A9\u68EE\u6797\u4E2D\u7684\u690D\u7269\u6210\u957F\u3002",
  894: "\u6574\u4E2A\u8EAB\u4F53\u662F\u5236\u9020\u7535\u80FD\u7684\u5668\u5B98\u3002\u53EF\u4EE5\u5236\u9020\u51FA\u4F3D\u52D2\u5C14\u5168\u57DF\u6240\u9700\u7684\u7535\u529B\u3002",
  895: "\u6574\u4E2A\u8EAB\u4F53\u662F\u9F99\u4E4B\u80FD\u91CF\u7684\u7ED3\u6676\u3002\u636E\u8BF4\u5B83\u62E5\u6709\u6240\u6709\u9F99\u5B9D\u53EF\u68A6\u7684\u80FD\u529B\u3002",
  896: "\u62E5\u6709\u5341\u5206\u60CA\u4EBA\u7684\u602A\u529B\u3002\u6234\u5728\u8138\u4E0A\u7684\u51B0\u4E4B\u9762\u7F69\u786C\u5EA6\u662F\u94BB\u77F3\u7684\uFF11\uFF10\uFF10\u500D",
  897: "\u5728\u9ED1\u6697\u7684\u591C\u665A\u4E2D\u5954\u8DD1\uFF0C\u5438\u53D6\u6B63\u5728\u7761\u89C9\u7684\u751F\u7269\u7684\u751F\u547D\u80FD\u91CF\u3002\u559C\u6B22\u5B64\u72EC\u548C\u9759\u5BC2\u3002",
  898: "\u66FE\u7ECF\u5728\u5F88\u4E45\u4EE5\u524D\u7EDF\u6CBB\u7740\u4F3D\u52D2\u5C14\u7684\u4F20\u8BF4\u4E4B\u738B\u3002\u62E5\u6709\u6CBB\u6108\u5FC3\u7075\u548C\u8BA9\u8349\u6728\u53D1\u82BD\u7684\u80FD\u529B\u3002",
  899: "\u8BE1\u89D2\u9E7F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u5927\u89D2\u5B9D\u53EF\u68A6\u3002",
  900: "\u5288\u65A7\u87B3\u8782\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u65A7\u94BA\u5B9D\u53EF\u68A6\u3002",
  901: "\u6708\u6708\u718A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u6CE5\u70AD\u5B9D\u53EF\u68A6\u3002",
  902: "\u5E7D\u5C3E\u7384\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u5927\u9C7C\u5B9D\u53EF\u68A6\u3002",
  903: "\u5927\u72C3\u62C9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u6500\u5D16\u5B9D\u53EF\u68A6\u3002",
  904: "\u4E07\u9488\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u5251\u5C71\u5B9D\u53EF\u68A6\u3002",
  905: "\u7737\u604B\u4E91\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u516B\u4E16\u4EE3\u7684\u7231\u618E\u5B9D\u53EF\u68A6\u3002",
  906: "\u65B0\u53F6\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u8349\u732B\u5B9D\u53EF\u68A6\u3002",
  907: "\u8482\u857E\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u8349\u732B\u5B9D\u53EF\u68A6\u3002",
  908: "\u9B54\u5E7B\u5047\u9762\u55B5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9B54\u672F\u5E08\u5B9D\u53EF\u68A6\u3002",
  909: "\u5446\u706B\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u706B\u9CC4\u5B9D\u53EF\u68A6\u3002",
  910: "\u7099\u70EB\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u706B\u9CC4\u5B9D\u53EF\u68A6\u3002",
  911: "\u9AA8\u7EB9\u5DE8\u58F0\u9CC4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6B4C\u624B\u5B9D\u53EF\u68A6\u3002",
  912: "\u6DA6\u6C34\u9E2D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5C0F\u9E2D\u5B9D\u53EF\u68A6\u3002",
  913: "\u6D8C\u8DC3\u9E2D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u4E60\u827A\u5B9D\u53EF\u68A6\u3002",
  914: "\u72C2\u6B22\u6D6A\u821E\u9E2D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u821E\u8005\u5B9D\u53EF\u68A6\u3002",
  915: "\u7231\u5403\u8C5A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u732A\u5B9D\u53EF\u68A6\u3002",
  916: "\u98D8\u9999\u8C5A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u732A\u5B9D\u53EF\u68A6\u3002",
  917: "\u56E2\u73E0\u86DB\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u7EBF\u7403\u5B9D\u53EF\u68A6\u3002",
  918: "\u64CD\u9677\u86DB\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9677\u9631\u5B9D\u53EF\u68A6\u3002",
  919: "\u8C46\u87CB\u87C0\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u8757\u866B\u5B9D\u53EF\u68A6\u3002",
  920: "\u70C8\u817F\u8757\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u8757\u866B\u5B9D\u53EF\u68A6\u3002",
  921: "\u5E03\u62E8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9F20\u5B9D\u53EF\u68A6\u3002",
  922: "\u5E03\u571F\u62E8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9F20\u5B9D\u53EF\u68A6\u3002",
  923: "\u5DF4\u5E03\u571F\u62E8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u62BC\u638C\u5B9D\u53EF\u68A6\u3002",
  924: "\u4E00\u5BF9\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6210\u5BF9\u5B9D\u53EF\u68A6\u3002",
  925: "\u4E00\u5BB6\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5BB6\u65CF\u5B9D\u53EF\u68A6\u3002",
  926: "\u72D7\u4ED4\u5305\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5C0F\u72D7\u5B9D\u53EF\u68A6\u3002",
  927: "\u9EBB\u82B1\u72AC\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u72D7\u5B9D\u53EF\u68A6\u3002",
  928: "\u8FF7\u4F60\u8299\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6A44\u6984\u5B9D\u53EF\u68A6\u3002",
  929: "\u5965\u5229\u7EBD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6A44\u6984\u5B9D\u53EF\u68A6\u3002",
  930: "\u5965\u5229\u74E6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6A44\u6984\u5B9D\u53EF\u68A6\u3002",
  931: "\u6012\u9E66\u54E5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9E66\u9E49\u5B9D\u53EF\u68A6\u3002",
  932: "\u76D0\u77F3\u5B9D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5CA9\u76D0\u5B9D\u53EF\u68A6\u3002",
  933: "\u76D0\u77F3\u5792\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5CA9\u76D0\u5B9D\u53EF\u68A6\u3002",
  934: "\u76D0\u77F3\u5DE8\u7075\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5CA9\u76D0\u5B9D\u53EF\u68A6\u3002",
  935: "\u70AD\u5C0F\u4F8D\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5C0F\u706B\u661F\u5B9D\u53EF\u68A6\u3002",
  936: "\u7EA2\u83B2\u94E0\u9A91\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u706B\u6218\u58EB\u5B9D\u53EF\u68A6\u3002",
  937: "\u82CD\u708E\u5203\u9B3C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u706B\u5251\u58EB\u5B9D\u53EF\u68A6\u3002",
  938: "\u5149\u86AA\u4ED4\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u7535\u874C\u86AA\u5B9D\u53EF\u68A6\u3002",
  939: "\u7535\u809A\u86D9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u7535\u86D9\u5B9D\u53EF\u68A6\u3002",
  940: "\u7535\u6D77\u71D5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6D77\u71D5\u5B9D\u53EF\u68A6\u3002",
  941: "\u5927\u7535\u6D77\u71D5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u519B\u8230\u9E1F\u5B9D\u53EF\u68A6\u3002",
  942: "\u5076\u53EB\u7352\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5C0F\u8F88\u5B9D\u53EF\u68A6\u3002",
  943: "\u7352\u6559\u7236\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5927\u4F6C\u5B9D\u53EF\u68A6\u3002",
  944: "\u6ECB\u6C41\u9F39\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6BD2\u9F20\u5B9D\u53EF\u68A6\u3002",
  945: "\u6D82\u6807\u5BA2\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6BD2\u7334\u5B9D\u53EF\u68A6\u3002",
  946: "\u7EB3\u566C\u8349\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6EDA\u8349\u5B9D\u53EF\u68A6\u3002",
  947: "\u6016\u7EB3\u566C\u8349\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6EDA\u8349\u5B9D\u53EF\u68A6\u3002",
  948: "\u539F\u91CE\u6C34\u6BCD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6728\u8033\u5B9D\u53EF\u68A6\u3002",
  949: "\u9646\u5730\u6C34\u6BCD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6728\u8033\u5B9D\u53EF\u68A6\u3002",
  950: "\u6BDB\u5D16\u87F9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u57CB\u4F0F\u5B9D\u53EF\u68A6\u3002",
  951: "\u70ED\u8FA3\u5A03\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u70ED\u8FA3\u5B9D\u53EF\u68A6\u3002",
  952: "\u72E0\u8FA3\u6912\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u70ED\u8FA3\u5B9D\u53EF\u68A6\u3002",
  953: "\u866B\u6EDA\u6CE5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6EDA\u52A8\u5B9D\u53EF\u68A6\u3002",
  954: "\u866B\u7532\u5723\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6EDA\u52A8\u5B9D\u53EF\u68A6\u3002",
  955: "\u98D8\u98D8\u96CF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u8936\u8FB9\u5B9D\u53EF\u68A6\u3002",
  956: "\u8D85\u80FD\u8273\u9E35\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9E35\u9E1F\u5B9D\u53EF\u68A6\u3002",
  957: "\u5C0F\u953B\u5320\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9524\u70BC\u5B9D\u53EF\u68A6\u3002",
  958: "\u5DE7\u953B\u5320\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9524\u5B50\u5B9D\u53EF\u68A6\u3002",
  959: "\u5DE8\u953B\u5320\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9524\u5B50\u5B9D\u53EF\u68A6\u3002",
  960: "\u6D77\u5730\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u7CEF\u9CD7\u5B9D\u53EF\u68A6\u3002",
  961: "\u4E09\u6D77\u5730\u9F20\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u7CEF\u9CD7\u5B9D\u53EF\u68A6\u3002",
  962: "\u4E0B\u77F3\u9E1F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6389\u4E1C\u897F\u5B9D\u53EF\u68A6\u3002",
  963: "\u6CE2\u666E\u6D77\u8C5A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6D77\u8C5A\u5B9D\u53EF\u68A6\u3002",
  964: "\u6D77\u8C5A\u4FA0\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6D77\u8C5A\u5B9D\u53EF\u68A6\u3002",
  965: "\u5657\u9686\u9686\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5355\u6C7D\u7F38\u5B9D\u53EF\u68A6\u3002",
  966: "\u666E\u9686\u9686\u59C6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u591A\u6C7D\u7F38\u5B9D\u53EF\u68A6\u3002",
  967: "\u6469\u6258\u8725\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5750\u9A91\u5B9D\u53EF\u68A6\u3002",
  968: "\u62D6\u62D6\u8693\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u86AF\u8693\u5B9D\u53EF\u68A6\u3002",
  969: "\u6676\u5149\u82BD\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u77FF\u77F3\u5B9D\u53EF\u68A6\u3002",
  970: "\u6676\u5149\u82B1\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u77FF\u77F3\u5B9D\u53EF\u68A6\u3002",
  971: "\u5893\u4ED4\u72D7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9B3C\u72AC\u5B9D\u53EF\u68A6\u3002",
  972: "\u5893\u626C\u72AC\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9B3C\u72AC\u5B9D\u53EF\u68A6\u3002",
  973: "\u7E8F\u7EA2\u9E64\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u540C\u6B65\u5B9D\u53EF\u68A6\u3002",
  974: "\u8D70\u9CB8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9646\u9CB8\u5B9D\u53EF\u68A6\u3002",
  975: "\u6D69\u5927\u9CB8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u9646\u9CB8\u5B9D\u53EF\u68A6\u3002",
  976: "\u8F7B\u8EAB\u9CD5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5378\u9664\u5B9D\u53EF\u68A6\u3002",
  977: "\u5403\u543C\u9738\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5927\u9CB6\u5B9D\u53EF\u68A6\u3002",
  978: "\u7C73\u7ACB\u9F99\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u62DF\u6001\u5B9D\u53EF\u68A6\u3002",
  979: "\u5F03\u4E16\u7334\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6124\u6012\u7334\u5B9D\u53EF\u68A6\u3002",
  980: "\u571F\u738B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u523A\u9C7C\u5B9D\u53EF\u68A6\u3002",
  981: "\u5947\u9E92\u9E9F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u957F\u9888\u5B9D\u53EF\u68A6\u3002",
  982: "\u571F\u9F99\u8282\u8282\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5730\u86C7\u5B9D\u53EF\u68A6\u3002",
  983: "\u4EC6\u5200\u5C06\u519B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5927\u5200\u5B9D\u53EF\u68A6\u3002",
  984: "\u96C4\u4F1F\u7259\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  985: "\u543C\u53EB\u5C3E\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  986: "\u731B\u6076\u83C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  987: "\u632F\u7FFC\u53D1\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  988: "\u722C\u5730\u7FC5\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  989: "\u6C99\u94C1\u76AE\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  990: "\u94C1\u8F4D\u8FF9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  991: "\u94C1\u5305\u88B1\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  992: "\u94C1\u81C2\u8180\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  993: "\u94C1\u8116\u9888\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  994: "\u94C1\u6BD2\u86FE\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  995: "\u94C1\u8346\u68D8\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  996: "\u51C9\u810A\u9F99\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u51B0\u9CCD\u5B9D\u53EF\u68A6\u3002",
  997: "\u51BB\u810A\u9F99\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u51B0\u9CCD\u5B9D\u53EF\u68A6\u3002",
  998: "\u621F\u810A\u9F99\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u51B0\u9F99\u5B9D\u53EF\u68A6\u3002",
  999: "\u7D22\u8D22\u7075\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u7BB1\u5B9D\u53EF\u68A6\u3002",
  1e3: "\u8D5B\u5BCC\u8C6A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u8005\u5B9D\u53EF\u68A6\u3002",
  1001: "\u53E4\u7B80\u8717\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u707E\u5384\u5B9D\u53EF\u68A6\u3002",
  1002: "\u53E4\u5251\u8C79\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u707E\u5384\u5B9D\u53EF\u68A6\u3002",
  1003: "\u53E4\u9F0E\u9E7F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u707E\u5384\u5B9D\u53EF\u68A6\u3002",
  1004: "\u53E4\u7389\u9C7C\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u707E\u5384\u5B9D\u53EF\u68A6\u3002",
  1005: "\u8F70\u9E23\u6708\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1006: "\u94C1\u6B66\u8005\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1007: "\u6545\u52D2\u987F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1008: "\u5BC6\u52D2\u987F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1009: "\u6CE2\u8361\u6C34\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1010: "\u94C1\u6591\u53F6\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u6096\u8C2C\u5B9D\u53EF\u68A6\u3002",
  1011: "\u88F9\u871C\u866B\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1012: "\u65AF\u9B54\u8336\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1013: "\u6765\u60B2\u7C97\u8336\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1014: "\u591F\u8D5E\u72D7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1015: "\u613F\u589E\u733F\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1016: "\u5409\u96C9\u9E21\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1017: "\u5384\u8BE1\u692A\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1018: "\u94DD\u94A2\u6865\u9F99\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1019: "\u871C\u96C6\u5927\u86C7\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1020: "\u7834\u7A7A\u7130\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1021: "\u731B\u96F7\u9F13\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1022: "\u94C1\u78D0\u5CA9\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1023: "\u94C1\u5934\u58F3\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1024: "\u592A\u4E50\u5DF4\u6208\u65AF\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002",
  1025: "\u6843\u6B79\u90CE\u662F\u9996\u6B21\u767B\u573A\u4E8E\u7B2C\u4E5D\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002"
};

// src/data/pokemonStats.ts
var AUTO_STATS = {
  1: [45, 49, 49, 65, 65, 45],
  2: [60, 62, 63, 80, 80, 60],
  3: [80, 82, 83, 100, 100, 80],
  4: [39, 52, 43, 60, 50, 65],
  5: [58, 64, 58, 80, 65, 80],
  6: [78, 84, 78, 109, 85, 100],
  7: [44, 48, 65, 50, 64, 43],
  8: [59, 63, 80, 65, 80, 58],
  9: [79, 83, 100, 85, 105, 78],
  10: [45, 30, 35, 20, 20, 45],
  11: [50, 20, 55, 25, 25, 30],
  12: [60, 45, 50, 90, 80, 70],
  13: [40, 35, 30, 20, 20, 50],
  14: [45, 25, 50, 25, 25, 35],
  15: [65, 90, 40, 45, 80, 75],
  16: [40, 45, 40, 35, 35, 56],
  17: [63, 60, 55, 50, 50, 71],
  18: [83, 80, 75, 70, 70, 101],
  19: [30, 56, 35, 25, 35, 72],
  20: [55, 81, 60, 50, 70, 97],
  21: [40, 60, 30, 31, 31, 70],
  22: [65, 90, 65, 61, 61, 100],
  23: [35, 60, 44, 40, 54, 55],
  24: [60, 95, 69, 65, 79, 80],
  25: [35, 55, 40, 50, 50, 90],
  26: [60, 90, 55, 90, 80, 110],
  27: [50, 75, 85, 20, 30, 40],
  28: [75, 100, 110, 45, 55, 65],
  29: [55, 47, 52, 40, 40, 41],
  30: [70, 62, 67, 55, 55, 56],
  31: [90, 92, 87, 75, 85, 76],
  32: [46, 57, 40, 40, 40, 50],
  33: [61, 72, 57, 55, 55, 65],
  34: [81, 102, 77, 85, 75, 85],
  35: [70, 45, 48, 60, 65, 35],
  36: [95, 70, 73, 95, 90, 60],
  37: [38, 41, 40, 50, 65, 65],
  38: [73, 76, 75, 81, 100, 100],
  39: [115, 45, 20, 45, 25, 20],
  40: [140, 70, 45, 85, 50, 45],
  41: [40, 45, 35, 30, 40, 55],
  42: [75, 80, 70, 65, 75, 90],
  43: [45, 50, 55, 75, 65, 30],
  44: [60, 65, 70, 85, 75, 40],
  45: [75, 80, 85, 110, 90, 50],
  46: [35, 70, 55, 45, 55, 25],
  47: [60, 95, 80, 60, 80, 30],
  48: [60, 55, 50, 40, 55, 45],
  49: [70, 65, 60, 90, 75, 90],
  50: [10, 55, 25, 35, 45, 95],
  51: [35, 100, 50, 50, 70, 120],
  52: [40, 45, 35, 40, 40, 90],
  53: [65, 70, 60, 65, 65, 115],
  54: [50, 52, 48, 65, 50, 55],
  55: [80, 82, 78, 95, 80, 85],
  56: [40, 80, 35, 35, 45, 70],
  57: [65, 105, 60, 60, 70, 95],
  58: [55, 70, 45, 70, 50, 60],
  59: [90, 110, 80, 100, 80, 95],
  60: [40, 50, 40, 40, 40, 90],
  61: [65, 65, 65, 50, 50, 90],
  62: [90, 95, 95, 70, 90, 70],
  63: [25, 20, 15, 105, 55, 90],
  64: [40, 35, 30, 120, 70, 105],
  65: [55, 50, 45, 135, 95, 120],
  66: [70, 80, 50, 35, 35, 35],
  67: [80, 100, 70, 50, 60, 45],
  68: [90, 130, 80, 65, 85, 55],
  69: [50, 75, 35, 70, 30, 40],
  70: [65, 90, 50, 85, 45, 55],
  71: [80, 105, 65, 100, 70, 70],
  72: [40, 40, 35, 50, 100, 70],
  73: [80, 70, 65, 80, 120, 100],
  74: [40, 80, 100, 30, 30, 20],
  75: [55, 95, 115, 45, 45, 35],
  76: [80, 120, 130, 55, 65, 45],
  77: [50, 85, 55, 65, 65, 90],
  78: [65, 100, 70, 80, 80, 105],
  79: [90, 65, 65, 40, 40, 15],
  80: [95, 75, 110, 100, 80, 30],
  81: [25, 35, 70, 95, 55, 45],
  82: [50, 60, 95, 120, 70, 70],
  83: [52, 90, 55, 58, 62, 60],
  84: [35, 85, 45, 35, 35, 75],
  85: [60, 110, 70, 60, 60, 110],
  86: [65, 45, 55, 45, 70, 45],
  87: [90, 70, 80, 70, 95, 70],
  88: [80, 80, 50, 40, 50, 25],
  89: [105, 105, 75, 65, 100, 50],
  90: [30, 65, 100, 45, 25, 40],
  91: [50, 95, 180, 85, 45, 70],
  92: [30, 35, 30, 100, 35, 80],
  93: [45, 50, 45, 115, 55, 95],
  94: [60, 65, 60, 130, 75, 110],
  95: [35, 45, 160, 30, 45, 70],
  96: [60, 48, 45, 43, 90, 42],
  97: [85, 73, 70, 73, 115, 67],
  98: [30, 105, 90, 25, 25, 50],
  99: [55, 130, 115, 50, 50, 75],
  100: [40, 30, 50, 55, 55, 100],
  101: [60, 50, 70, 80, 80, 150],
  102: [60, 40, 80, 60, 45, 40],
  103: [95, 95, 85, 125, 75, 55],
  104: [50, 50, 95, 40, 50, 35],
  105: [60, 80, 110, 50, 80, 45],
  106: [50, 120, 53, 35, 110, 87],
  107: [50, 105, 79, 35, 110, 76],
  108: [90, 55, 75, 60, 75, 30],
  109: [40, 65, 95, 60, 45, 35],
  110: [65, 90, 120, 85, 70, 60],
  111: [80, 85, 95, 30, 30, 25],
  112: [105, 130, 120, 45, 45, 40],
  113: [250, 5, 5, 35, 105, 50],
  114: [65, 55, 115, 100, 40, 60],
  115: [105, 95, 80, 40, 80, 90],
  116: [30, 40, 70, 70, 25, 60],
  117: [55, 65, 95, 95, 45, 85],
  118: [45, 67, 60, 35, 50, 63],
  119: [80, 92, 65, 65, 80, 68],
  120: [30, 45, 55, 70, 55, 85],
  121: [60, 75, 85, 100, 85, 115],
  122: [40, 45, 65, 100, 120, 90],
  123: [70, 110, 80, 55, 80, 105],
  124: [65, 50, 35, 115, 95, 95],
  125: [65, 83, 57, 95, 85, 105],
  126: [65, 95, 57, 100, 85, 93],
  127: [65, 125, 100, 55, 70, 85],
  128: [75, 100, 95, 40, 70, 110],
  129: [20, 10, 55, 15, 20, 80],
  130: [95, 125, 79, 60, 100, 81],
  131: [130, 85, 80, 85, 95, 60],
  132: [48, 48, 48, 48, 48, 48],
  133: [55, 55, 50, 45, 65, 55],
  134: [130, 65, 60, 110, 95, 65],
  135: [65, 65, 60, 110, 95, 130],
  136: [65, 130, 60, 95, 110, 65],
  137: [65, 60, 70, 85, 75, 40],
  138: [35, 40, 100, 90, 55, 35],
  139: [70, 60, 125, 115, 70, 55],
  140: [30, 80, 90, 55, 45, 55],
  141: [60, 115, 105, 65, 70, 80],
  142: [80, 105, 65, 60, 75, 130],
  143: [160, 110, 65, 65, 110, 30],
  144: [90, 85, 100, 95, 125, 85],
  145: [90, 90, 85, 125, 90, 100],
  146: [90, 100, 90, 125, 85, 90],
  147: [41, 64, 45, 50, 50, 50],
  148: [61, 84, 65, 70, 70, 70],
  149: [91, 134, 95, 100, 100, 80],
  150: [106, 110, 90, 154, 90, 130],
  151: [100, 100, 100, 100, 100, 100],
  152: [45, 49, 65, 49, 65, 45],
  153: [60, 62, 80, 63, 80, 60],
  154: [80, 82, 100, 83, 100, 80],
  155: [39, 52, 43, 60, 50, 65],
  156: [58, 64, 58, 80, 65, 80],
  157: [78, 84, 78, 109, 85, 100],
  158: [50, 65, 64, 44, 48, 43],
  159: [65, 80, 80, 59, 63, 58],
  160: [85, 105, 100, 79, 83, 78],
  161: [35, 46, 34, 35, 45, 20],
  162: [85, 76, 64, 45, 55, 90],
  163: [60, 30, 30, 36, 56, 50],
  164: [100, 50, 50, 86, 96, 70],
  165: [40, 20, 30, 40, 80, 55],
  166: [55, 35, 50, 55, 110, 85],
  167: [40, 60, 40, 40, 40, 30],
  168: [70, 90, 70, 60, 70, 40],
  169: [85, 90, 80, 70, 80, 130],
  170: [75, 38, 38, 56, 56, 67],
  171: [125, 58, 58, 76, 76, 67],
  172: [20, 40, 15, 35, 35, 60],
  173: [50, 25, 28, 45, 55, 15],
  174: [90, 30, 15, 40, 20, 15],
  175: [35, 20, 65, 40, 65, 20],
  176: [55, 40, 85, 80, 105, 40],
  177: [40, 50, 45, 70, 45, 70],
  178: [65, 75, 70, 95, 70, 95],
  179: [55, 40, 40, 65, 45, 35],
  180: [70, 55, 55, 80, 60, 45],
  181: [90, 75, 85, 115, 90, 55],
  182: [75, 80, 95, 90, 100, 50],
  183: [70, 20, 50, 20, 50, 40],
  184: [100, 50, 80, 60, 80, 50],
  185: [70, 100, 115, 30, 65, 30],
  186: [90, 75, 75, 90, 100, 70],
  187: [35, 35, 40, 35, 55, 50],
  188: [55, 45, 50, 45, 65, 80],
  189: [75, 55, 70, 55, 95, 110],
  190: [55, 70, 55, 40, 55, 85],
  191: [30, 30, 30, 30, 30, 30],
  192: [75, 75, 55, 105, 85, 30],
  193: [65, 65, 45, 75, 45, 95],
  194: [55, 45, 45, 25, 25, 15],
  195: [95, 85, 85, 65, 65, 35],
  196: [65, 65, 60, 130, 95, 110],
  197: [95, 65, 110, 60, 130, 65],
  198: [60, 85, 42, 85, 42, 91],
  199: [95, 75, 80, 100, 110, 30],
  200: [60, 60, 60, 85, 85, 85],
  201: [48, 72, 48, 72, 48, 48],
  202: [190, 33, 58, 33, 58, 33],
  203: [70, 80, 65, 90, 65, 85],
  204: [50, 65, 90, 35, 35, 15],
  205: [75, 90, 140, 60, 60, 40],
  206: [100, 70, 70, 65, 65, 45],
  207: [65, 75, 105, 35, 65, 85],
  208: [75, 85, 200, 55, 65, 30],
  209: [60, 80, 50, 40, 40, 30],
  210: [90, 120, 75, 60, 60, 45],
  211: [65, 95, 85, 55, 55, 85],
  212: [70, 130, 100, 55, 80, 65],
  213: [20, 10, 230, 10, 230, 5],
  214: [80, 125, 75, 40, 95, 85],
  215: [55, 95, 55, 35, 75, 115],
  216: [60, 80, 50, 50, 50, 40],
  217: [90, 130, 75, 75, 75, 55],
  218: [40, 40, 40, 70, 40, 20],
  219: [60, 50, 120, 90, 80, 30],
  220: [50, 50, 40, 30, 30, 50],
  221: [100, 100, 80, 60, 60, 50],
  222: [65, 55, 95, 65, 95, 35],
  223: [35, 65, 35, 65, 35, 65],
  224: [75, 105, 75, 105, 75, 45],
  225: [45, 55, 45, 65, 45, 75],
  226: [85, 40, 70, 80, 140, 70],
  227: [65, 80, 140, 40, 70, 70],
  228: [45, 60, 30, 80, 50, 65],
  229: [75, 90, 50, 110, 80, 95],
  230: [75, 95, 95, 95, 95, 85],
  231: [90, 60, 60, 40, 40, 40],
  232: [90, 120, 120, 60, 60, 50],
  233: [85, 80, 90, 105, 95, 60],
  234: [73, 95, 62, 85, 65, 85],
  235: [55, 20, 35, 20, 45, 75],
  236: [35, 35, 35, 35, 35, 35],
  237: [50, 95, 95, 35, 110, 70],
  238: [45, 30, 15, 85, 65, 65],
  239: [45, 63, 37, 65, 55, 95],
  240: [45, 75, 37, 70, 55, 83],
  241: [95, 80, 105, 40, 70, 100],
  242: [255, 10, 10, 75, 135, 55],
  243: [90, 85, 75, 115, 100, 115],
  244: [115, 115, 85, 90, 75, 100],
  245: [100, 75, 115, 90, 115, 85],
  246: [50, 64, 50, 45, 50, 41],
  247: [70, 84, 70, 65, 70, 51],
  248: [100, 134, 110, 95, 100, 61],
  249: [106, 90, 130, 90, 154, 110],
  250: [106, 130, 90, 110, 154, 90],
  251: [100, 100, 100, 100, 100, 100],
  252: [40, 45, 35, 65, 55, 70],
  253: [50, 65, 45, 85, 65, 95],
  254: [70, 85, 65, 105, 85, 120],
  255: [45, 60, 40, 70, 50, 45],
  256: [60, 85, 60, 85, 60, 55],
  257: [80, 120, 70, 110, 70, 80],
  258: [50, 70, 50, 50, 50, 40],
  259: [70, 85, 70, 60, 70, 50],
  260: [100, 110, 90, 85, 90, 60],
  261: [35, 55, 35, 30, 30, 35],
  262: [70, 90, 70, 60, 60, 70],
  263: [38, 30, 41, 30, 41, 60],
  264: [78, 70, 61, 50, 61, 100],
  265: [45, 45, 35, 20, 30, 20],
  266: [50, 35, 55, 25, 25, 15],
  267: [60, 70, 50, 100, 50, 65],
  268: [50, 35, 55, 25, 25, 15],
  269: [60, 50, 70, 50, 90, 65],
  270: [40, 30, 30, 40, 50, 30],
  271: [60, 50, 50, 60, 70, 50],
  272: [80, 70, 70, 90, 100, 70],
  273: [40, 40, 50, 30, 30, 30],
  274: [70, 70, 40, 60, 40, 60],
  275: [90, 100, 60, 90, 60, 80],
  276: [40, 55, 30, 30, 30, 85],
  277: [60, 85, 60, 75, 50, 125],
  278: [40, 30, 30, 55, 30, 85],
  279: [60, 50, 100, 95, 70, 65],
  280: [28, 25, 25, 45, 35, 40],
  281: [38, 35, 35, 65, 55, 50],
  282: [68, 65, 65, 125, 115, 80],
  283: [40, 30, 32, 50, 52, 65],
  284: [70, 60, 62, 100, 82, 80],
  285: [60, 40, 60, 40, 60, 35],
  286: [60, 130, 80, 60, 60, 70],
  287: [60, 60, 60, 35, 35, 30],
  288: [80, 80, 80, 55, 55, 90],
  289: [150, 160, 100, 95, 65, 100],
  290: [31, 45, 90, 30, 30, 40],
  291: [61, 90, 45, 50, 50, 160],
  292: [1, 90, 45, 30, 30, 40],
  293: [64, 51, 23, 51, 23, 28],
  294: [84, 71, 43, 71, 43, 48],
  295: [104, 91, 63, 91, 73, 68],
  296: [72, 60, 30, 20, 30, 25],
  297: [144, 120, 60, 40, 60, 50],
  298: [50, 20, 40, 20, 40, 20],
  299: [30, 45, 135, 45, 90, 30],
  300: [50, 45, 45, 35, 35, 50],
  301: [70, 65, 65, 55, 55, 90],
  302: [50, 75, 75, 65, 65, 50],
  303: [50, 85, 85, 55, 55, 50],
  304: [50, 70, 100, 40, 40, 30],
  305: [60, 90, 140, 50, 50, 40],
  306: [70, 110, 180, 60, 60, 50],
  307: [30, 40, 55, 40, 55, 60],
  308: [60, 60, 75, 60, 75, 80],
  309: [40, 45, 40, 65, 40, 65],
  310: [70, 75, 60, 105, 60, 105],
  311: [60, 50, 40, 85, 75, 95],
  312: [60, 40, 50, 75, 85, 95],
  313: [65, 73, 75, 47, 85, 85],
  314: [65, 47, 75, 73, 85, 85],
  315: [50, 60, 45, 100, 80, 65],
  316: [70, 43, 53, 43, 53, 40],
  317: [100, 73, 83, 73, 83, 55],
  318: [45, 90, 20, 65, 20, 65],
  319: [70, 120, 40, 95, 40, 95],
  320: [130, 70, 35, 70, 35, 60],
  321: [170, 90, 45, 90, 45, 60],
  322: [60, 60, 40, 65, 45, 35],
  323: [70, 100, 70, 105, 75, 40],
  324: [70, 85, 140, 85, 70, 20],
  325: [60, 25, 35, 70, 80, 60],
  326: [80, 45, 65, 90, 110, 80],
  327: [60, 60, 60, 60, 60, 60],
  328: [45, 100, 45, 45, 45, 10],
  329: [50, 70, 50, 50, 50, 70],
  330: [80, 100, 80, 80, 80, 100],
  331: [50, 85, 40, 85, 40, 35],
  332: [70, 115, 60, 115, 60, 55],
  333: [45, 40, 60, 40, 75, 50],
  334: [75, 70, 90, 70, 105, 80],
  335: [73, 115, 60, 60, 60, 90],
  336: [73, 100, 60, 100, 60, 65],
  337: [90, 55, 65, 95, 85, 70],
  338: [90, 95, 85, 55, 65, 70],
  339: [50, 48, 43, 46, 41, 60],
  340: [110, 78, 73, 76, 71, 60],
  341: [43, 80, 65, 50, 35, 35],
  342: [63, 120, 85, 90, 55, 55],
  343: [40, 40, 55, 40, 70, 55],
  344: [60, 70, 105, 70, 120, 75],
  345: [66, 41, 77, 61, 87, 23],
  346: [86, 81, 97, 81, 107, 43],
  347: [45, 95, 50, 40, 50, 75],
  348: [75, 125, 100, 70, 80, 45],
  349: [20, 15, 20, 10, 55, 80],
  350: [95, 60, 79, 100, 125, 81],
  351: [70, 70, 70, 70, 70, 70],
  352: [60, 90, 70, 60, 120, 40],
  353: [44, 75, 35, 63, 33, 45],
  354: [64, 115, 65, 83, 63, 65],
  355: [20, 40, 90, 30, 90, 25],
  356: [40, 70, 130, 60, 130, 25],
  357: [99, 68, 83, 72, 87, 51],
  358: [75, 50, 80, 95, 90, 65],
  359: [65, 130, 60, 75, 60, 75],
  360: [95, 23, 48, 23, 48, 23],
  361: [50, 50, 50, 50, 50, 50],
  362: [80, 80, 80, 80, 80, 80],
  363: [70, 40, 50, 55, 50, 25],
  364: [90, 60, 70, 75, 70, 45],
  365: [110, 80, 90, 95, 90, 65],
  366: [35, 64, 85, 74, 55, 32],
  367: [55, 104, 105, 94, 75, 52],
  368: [55, 84, 105, 114, 75, 52],
  369: [100, 90, 130, 45, 65, 55],
  370: [43, 30, 55, 40, 65, 97],
  371: [45, 75, 60, 40, 30, 50],
  372: [65, 95, 100, 60, 50, 50],
  373: [95, 135, 80, 110, 80, 100],
  374: [40, 55, 80, 35, 60, 30],
  375: [60, 75, 100, 55, 80, 50],
  376: [80, 135, 130, 95, 90, 70],
  377: [80, 100, 200, 50, 100, 50],
  378: [80, 50, 100, 100, 200, 50],
  379: [80, 75, 150, 75, 150, 50],
  380: [80, 80, 90, 110, 130, 110],
  381: [80, 90, 80, 130, 110, 110],
  382: [100, 100, 90, 150, 140, 90],
  383: [100, 150, 140, 100, 90, 90],
  384: [105, 150, 90, 150, 90, 95],
  385: [100, 100, 100, 100, 100, 100],
  386: [50, 150, 50, 150, 50, 150],
  387: [55, 68, 64, 45, 55, 31],
  388: [75, 89, 85, 55, 65, 36],
  389: [95, 109, 105, 75, 85, 56],
  390: [44, 58, 44, 58, 44, 61],
  391: [64, 78, 52, 78, 52, 81],
  392: [76, 104, 71, 104, 71, 108],
  393: [53, 51, 53, 61, 56, 40],
  394: [64, 66, 68, 81, 76, 50],
  395: [84, 86, 88, 111, 101, 60],
  396: [40, 55, 30, 30, 30, 60],
  397: [55, 75, 50, 40, 40, 80],
  398: [85, 120, 70, 50, 60, 100],
  399: [59, 45, 40, 35, 40, 31],
  400: [79, 85, 60, 55, 60, 71],
  401: [37, 25, 41, 25, 41, 25],
  402: [77, 85, 51, 55, 51, 65],
  403: [45, 65, 34, 40, 34, 45],
  404: [60, 85, 49, 60, 49, 60],
  405: [80, 120, 79, 95, 79, 70],
  406: [40, 30, 35, 50, 70, 55],
  407: [60, 70, 65, 125, 105, 90],
  408: [67, 125, 40, 30, 30, 58],
  409: [97, 165, 60, 65, 50, 58],
  410: [30, 42, 118, 42, 88, 30],
  411: [60, 52, 168, 47, 138, 30],
  412: [40, 29, 45, 29, 45, 36],
  413: [60, 59, 85, 79, 105, 36],
  414: [70, 94, 50, 94, 50, 66],
  415: [30, 30, 42, 30, 42, 70],
  416: [70, 80, 102, 80, 102, 40],
  417: [60, 45, 70, 45, 90, 95],
  418: [55, 65, 35, 60, 30, 85],
  419: [85, 105, 55, 85, 50, 115],
  420: [45, 35, 45, 62, 53, 35],
  421: [70, 60, 70, 87, 78, 85],
  422: [76, 48, 48, 57, 62, 34],
  423: [111, 83, 68, 92, 82, 39],
  424: [75, 100, 66, 60, 66, 115],
  425: [90, 50, 34, 60, 44, 70],
  426: [150, 80, 44, 90, 54, 80],
  427: [55, 66, 44, 44, 56, 85],
  428: [65, 76, 84, 54, 96, 105],
  429: [60, 60, 60, 105, 105, 105],
  430: [100, 125, 52, 105, 52, 71],
  431: [49, 55, 42, 42, 37, 85],
  432: [71, 82, 64, 64, 59, 112],
  433: [45, 30, 50, 65, 50, 45],
  434: [63, 63, 47, 41, 41, 74],
  435: [103, 93, 67, 71, 61, 84],
  436: [57, 24, 86, 24, 86, 23],
  437: [67, 89, 116, 79, 116, 33],
  438: [50, 80, 95, 10, 45, 10],
  439: [20, 25, 45, 70, 90, 60],
  440: [100, 5, 5, 15, 65, 30],
  441: [76, 65, 45, 92, 42, 91],
  442: [50, 92, 108, 92, 108, 35],
  443: [58, 70, 45, 40, 45, 42],
  444: [68, 90, 65, 50, 55, 82],
  445: [108, 130, 95, 80, 85, 102],
  446: [135, 85, 40, 40, 85, 5],
  447: [40, 70, 40, 35, 40, 60],
  448: [70, 110, 70, 115, 70, 90],
  449: [68, 72, 78, 38, 42, 32],
  450: [108, 112, 118, 68, 72, 47],
  451: [40, 50, 90, 30, 55, 65],
  452: [70, 90, 110, 60, 75, 95],
  453: [48, 61, 40, 61, 40, 50],
  454: [83, 106, 65, 86, 65, 85],
  455: [74, 100, 72, 90, 72, 46],
  456: [49, 49, 56, 49, 61, 66],
  457: [69, 69, 76, 69, 86, 91],
  458: [45, 20, 50, 60, 120, 50],
  459: [60, 62, 50, 62, 60, 40],
  460: [90, 92, 75, 92, 85, 60],
  461: [70, 120, 65, 45, 85, 125],
  462: [70, 70, 115, 130, 90, 60],
  463: [110, 85, 95, 80, 95, 50],
  464: [115, 140, 130, 55, 55, 40],
  465: [100, 100, 125, 110, 50, 50],
  466: [75, 123, 67, 95, 85, 95],
  467: [75, 95, 67, 125, 95, 83],
  468: [85, 50, 95, 120, 115, 80],
  469: [86, 76, 86, 116, 56, 95],
  470: [65, 110, 130, 60, 65, 95],
  471: [65, 60, 110, 130, 95, 65],
  472: [75, 95, 125, 45, 75, 95],
  473: [110, 130, 80, 70, 60, 80],
  474: [85, 80, 70, 135, 75, 90],
  475: [68, 125, 65, 65, 115, 80],
  476: [60, 55, 145, 75, 150, 40],
  477: [45, 100, 135, 65, 135, 45],
  478: [70, 80, 70, 80, 70, 110],
  479: [50, 50, 77, 95, 77, 91],
  480: [75, 75, 130, 75, 130, 95],
  481: [80, 105, 105, 105, 105, 80],
  482: [75, 125, 70, 125, 70, 115],
  483: [100, 120, 120, 150, 100, 90],
  484: [90, 120, 100, 150, 120, 100],
  485: [91, 90, 106, 130, 106, 77],
  486: [110, 160, 110, 80, 110, 100],
  487: [150, 100, 120, 100, 120, 90],
  488: [120, 70, 110, 75, 120, 85],
  489: [80, 80, 80, 80, 80, 80],
  490: [100, 100, 100, 100, 100, 100],
  491: [70, 90, 90, 135, 90, 125],
  492: [100, 100, 100, 100, 100, 100],
  493: [120, 120, 120, 120, 120, 120],
  494: [100, 100, 100, 100, 100, 100],
  495: [45, 45, 55, 45, 55, 63],
  496: [60, 60, 75, 60, 75, 83],
  497: [75, 75, 95, 75, 95, 113],
  498: [65, 63, 45, 45, 45, 45],
  499: [90, 93, 55, 70, 55, 55],
  500: [110, 123, 65, 100, 65, 65],
  501: [55, 55, 45, 63, 45, 45],
  502: [75, 75, 60, 83, 60, 60],
  503: [95, 100, 85, 108, 70, 70],
  504: [45, 55, 39, 35, 39, 42],
  505: [60, 85, 69, 60, 69, 77],
  506: [45, 60, 45, 25, 45, 55],
  507: [65, 80, 65, 35, 65, 60],
  508: [85, 110, 90, 45, 90, 80],
  509: [41, 50, 37, 50, 37, 66],
  510: [64, 88, 50, 88, 50, 106],
  511: [50, 53, 48, 53, 48, 64],
  512: [75, 98, 63, 98, 63, 101],
  513: [50, 53, 48, 53, 48, 64],
  514: [75, 98, 63, 98, 63, 101],
  515: [50, 53, 48, 53, 48, 64],
  516: [75, 98, 63, 98, 63, 101],
  517: [76, 25, 45, 67, 55, 24],
  518: [116, 55, 85, 107, 95, 29],
  519: [50, 55, 50, 36, 30, 43],
  520: [62, 77, 62, 50, 42, 65],
  521: [80, 115, 80, 65, 55, 93],
  522: [45, 60, 32, 50, 32, 76],
  523: [75, 100, 63, 80, 63, 116],
  524: [55, 75, 85, 25, 25, 15],
  525: [70, 105, 105, 50, 40, 20],
  526: [85, 135, 130, 60, 80, 25],
  527: [65, 45, 43, 55, 43, 72],
  528: [67, 57, 55, 77, 55, 114],
  529: [60, 85, 40, 30, 45, 68],
  530: [110, 135, 60, 50, 65, 88],
  531: [103, 60, 86, 60, 86, 50],
  532: [75, 80, 55, 25, 35, 35],
  533: [85, 105, 85, 40, 50, 40],
  534: [105, 140, 95, 55, 65, 45],
  535: [50, 50, 40, 50, 40, 64],
  536: [75, 65, 55, 65, 55, 69],
  537: [105, 95, 75, 85, 75, 74],
  538: [120, 100, 85, 30, 85, 45],
  539: [75, 125, 75, 30, 75, 85],
  540: [45, 53, 70, 40, 60, 42],
  541: [55, 63, 90, 50, 80, 42],
  542: [75, 103, 80, 70, 80, 92],
  543: [30, 45, 59, 30, 39, 57],
  544: [40, 55, 99, 40, 79, 47],
  545: [60, 100, 89, 55, 69, 112],
  546: [40, 27, 60, 37, 50, 66],
  547: [60, 67, 85, 77, 75, 116],
  548: [45, 35, 50, 70, 50, 30],
  549: [70, 60, 75, 110, 75, 90],
  550: [70, 92, 65, 80, 55, 98],
  551: [50, 72, 35, 35, 35, 65],
  552: [60, 82, 45, 45, 45, 74],
  553: [95, 117, 80, 65, 70, 92],
  554: [70, 90, 45, 15, 45, 50],
  555: [105, 140, 55, 30, 55, 95],
  556: [75, 86, 67, 106, 67, 60],
  557: [50, 65, 85, 35, 35, 55],
  558: [70, 105, 125, 65, 75, 45],
  559: [50, 75, 70, 35, 70, 48],
  560: [65, 90, 115, 45, 115, 58],
  561: [72, 58, 80, 103, 80, 97],
  562: [38, 30, 85, 55, 65, 30],
  563: [58, 50, 145, 95, 105, 30],
  564: [54, 78, 103, 53, 45, 22],
  565: [74, 108, 133, 83, 65, 32],
  566: [55, 112, 45, 74, 45, 70],
  567: [75, 140, 65, 112, 65, 110],
  568: [50, 50, 62, 40, 62, 65],
  569: [80, 95, 82, 60, 82, 75],
  570: [40, 65, 40, 80, 40, 65],
  571: [60, 105, 60, 120, 60, 105],
  572: [55, 50, 40, 40, 40, 75],
  573: [75, 95, 60, 65, 60, 115],
  574: [45, 30, 50, 55, 65, 45],
  575: [60, 45, 70, 75, 85, 55],
  576: [70, 55, 95, 95, 110, 65],
  577: [45, 30, 40, 105, 50, 20],
  578: [65, 40, 50, 125, 60, 30],
  579: [110, 65, 75, 125, 85, 30],
  580: [62, 44, 50, 44, 50, 55],
  581: [75, 87, 63, 87, 63, 98],
  582: [36, 50, 50, 65, 60, 44],
  583: [51, 65, 65, 80, 75, 59],
  584: [71, 95, 85, 110, 95, 79],
  585: [60, 60, 50, 40, 50, 75],
  586: [80, 100, 70, 60, 70, 95],
  587: [55, 75, 60, 75, 60, 103],
  588: [50, 75, 45, 40, 45, 60],
  589: [70, 135, 105, 60, 105, 20],
  590: [69, 55, 45, 55, 55, 15],
  591: [114, 85, 70, 85, 80, 30],
  592: [55, 40, 50, 65, 85, 40],
  593: [100, 60, 70, 85, 105, 60],
  594: [165, 75, 80, 40, 45, 65],
  595: [50, 47, 50, 57, 50, 65],
  596: [70, 77, 60, 97, 60, 108],
  597: [44, 50, 91, 24, 86, 10],
  598: [74, 94, 131, 54, 116, 20],
  599: [40, 55, 70, 45, 60, 30],
  600: [60, 80, 95, 70, 85, 50],
  601: [60, 100, 115, 70, 85, 90],
  602: [35, 55, 40, 45, 40, 60],
  603: [65, 85, 70, 75, 70, 40],
  604: [85, 115, 80, 105, 80, 50],
  605: [55, 55, 55, 85, 55, 30],
  606: [75, 75, 75, 125, 95, 40],
  607: [50, 30, 55, 65, 55, 20],
  608: [60, 40, 60, 95, 60, 55],
  609: [60, 55, 90, 145, 90, 80],
  610: [46, 87, 60, 30, 40, 57],
  611: [66, 117, 70, 40, 50, 67],
  612: [76, 147, 90, 60, 70, 97],
  613: [55, 70, 40, 60, 40, 40],
  614: [95, 130, 80, 70, 80, 50],
  615: [80, 50, 50, 95, 135, 105],
  616: [50, 40, 85, 40, 65, 25],
  617: [80, 70, 40, 100, 60, 145],
  618: [109, 66, 84, 81, 99, 32],
  619: [45, 85, 50, 55, 50, 65],
  620: [65, 125, 60, 95, 60, 105],
  621: [77, 120, 90, 60, 90, 48],
  622: [59, 74, 50, 35, 50, 35],
  623: [89, 124, 80, 55, 80, 55],
  624: [45, 85, 70, 40, 40, 60],
  625: [65, 125, 100, 60, 70, 70],
  626: [95, 110, 95, 40, 95, 55],
  627: [70, 83, 50, 37, 50, 60],
  628: [100, 123, 75, 57, 75, 80],
  629: [70, 55, 75, 45, 65, 60],
  630: [110, 65, 105, 55, 95, 80],
  631: [85, 97, 66, 105, 66, 65],
  632: [58, 109, 112, 48, 48, 109],
  633: [52, 65, 50, 45, 50, 38],
  634: [72, 85, 70, 65, 70, 58],
  635: [92, 105, 90, 125, 90, 98],
  636: [55, 85, 55, 50, 55, 60],
  637: [85, 60, 65, 135, 105, 100],
  638: [91, 90, 129, 90, 72, 108],
  639: [91, 129, 90, 72, 90, 108],
  640: [91, 90, 72, 90, 129, 108],
  641: [79, 115, 70, 125, 80, 111],
  642: [79, 115, 70, 125, 80, 111],
  643: [100, 120, 100, 150, 120, 90],
  644: [100, 150, 120, 120, 100, 90],
  645: [89, 125, 90, 115, 80, 101],
  646: [125, 130, 90, 130, 90, 95],
  647: [91, 72, 90, 129, 90, 108],
  648: [100, 77, 77, 128, 128, 90],
  649: [71, 120, 95, 120, 95, 99],
  650: [56, 61, 65, 48, 45, 38],
  651: [61, 78, 95, 56, 58, 57],
  652: [88, 107, 122, 74, 75, 64],
  653: [40, 45, 40, 62, 60, 60],
  654: [59, 59, 58, 90, 70, 73],
  655: [75, 69, 72, 114, 100, 104],
  656: [41, 56, 40, 62, 44, 71],
  657: [54, 63, 52, 83, 56, 97],
  658: [72, 95, 67, 103, 71, 122],
  659: [38, 36, 38, 32, 36, 57],
  660: [85, 56, 77, 50, 77, 78],
  661: [45, 50, 43, 40, 38, 62],
  662: [62, 73, 55, 56, 52, 84],
  663: [78, 81, 71, 74, 69, 126],
  664: [38, 35, 40, 27, 25, 35],
  665: [45, 22, 60, 27, 30, 29],
  666: [80, 52, 50, 90, 50, 89],
  667: [62, 50, 58, 73, 54, 72],
  668: [86, 68, 72, 109, 66, 106],
  669: [44, 38, 39, 61, 79, 42],
  670: [54, 45, 47, 75, 98, 52],
  671: [78, 65, 68, 112, 154, 75],
  672: [66, 65, 48, 62, 57, 52],
  673: [123, 100, 62, 97, 81, 68],
  674: [67, 82, 62, 46, 48, 43],
  675: [95, 124, 78, 69, 71, 58],
  676: [75, 80, 60, 65, 90, 102],
  677: [62, 48, 54, 63, 60, 68],
  678: [74, 48, 76, 83, 81, 104],
  679: [45, 80, 100, 35, 37, 28],
  680: [59, 110, 150, 45, 49, 35],
  681: [60, 50, 140, 50, 140, 60],
  682: [78, 52, 60, 63, 65, 23],
  683: [101, 72, 72, 99, 89, 29],
  684: [62, 48, 66, 59, 57, 49],
  685: [82, 80, 86, 85, 75, 72],
  686: [53, 54, 53, 37, 46, 45],
  687: [86, 92, 88, 68, 75, 73],
  688: [42, 52, 67, 39, 56, 50],
  689: [72, 105, 115, 54, 86, 68],
  690: [50, 60, 60, 60, 60, 30],
  691: [65, 75, 90, 97, 123, 44],
  692: [50, 53, 62, 58, 63, 44],
  693: [71, 73, 88, 120, 89, 59],
  694: [44, 38, 33, 61, 43, 70],
  695: [62, 55, 52, 109, 94, 109],
  696: [58, 89, 77, 45, 45, 48],
  697: [82, 121, 119, 69, 59, 71],
  698: [77, 59, 50, 67, 63, 46],
  699: [123, 77, 72, 99, 92, 58],
  700: [95, 65, 65, 110, 130, 60],
  701: [78, 92, 75, 74, 63, 118],
  702: [67, 58, 57, 81, 67, 101],
  703: [50, 50, 150, 50, 150, 50],
  704: [45, 50, 35, 55, 75, 40],
  705: [68, 75, 53, 83, 113, 60],
  706: [90, 100, 70, 110, 150, 80],
  707: [57, 80, 91, 80, 87, 75],
  708: [43, 70, 48, 50, 60, 38],
  709: [85, 110, 76, 65, 82, 56],
  710: [49, 66, 70, 44, 55, 51],
  711: [65, 90, 122, 58, 75, 84],
  712: [55, 69, 85, 32, 35, 28],
  713: [95, 117, 184, 44, 46, 28],
  714: [40, 30, 35, 45, 40, 55],
  715: [85, 70, 80, 97, 80, 123],
  716: [126, 131, 95, 131, 98, 99],
  717: [126, 131, 95, 131, 98, 99],
  718: [108, 100, 121, 81, 95, 95],
  719: [50, 100, 150, 100, 150, 50],
  720: [80, 110, 60, 150, 130, 70],
  721: [80, 110, 120, 130, 90, 70],
  722: [68, 55, 55, 50, 50, 42],
  723: [78, 75, 75, 70, 70, 52],
  724: [78, 107, 75, 100, 100, 70],
  725: [45, 65, 40, 60, 40, 70],
  726: [65, 85, 50, 80, 50, 90],
  727: [95, 115, 90, 80, 90, 60],
  728: [50, 54, 54, 66, 56, 40],
  729: [60, 69, 69, 91, 81, 50],
  730: [80, 74, 74, 126, 116, 60],
  731: [35, 75, 30, 30, 30, 65],
  732: [55, 85, 50, 40, 50, 75],
  733: [80, 120, 75, 75, 75, 60],
  734: [48, 70, 30, 30, 30, 45],
  735: [88, 110, 60, 55, 60, 45],
  736: [47, 62, 45, 55, 45, 46],
  737: [57, 82, 95, 55, 75, 36],
  738: [77, 70, 90, 145, 75, 43],
  739: [47, 82, 57, 42, 47, 63],
  740: [97, 132, 77, 62, 67, 43],
  741: [75, 70, 70, 98, 70, 93],
  742: [40, 45, 40, 55, 40, 84],
  743: [60, 55, 60, 95, 70, 124],
  744: [45, 65, 40, 30, 40, 60],
  745: [75, 115, 65, 55, 65, 112],
  746: [45, 20, 20, 25, 25, 40],
  747: [50, 53, 62, 43, 52, 45],
  748: [50, 63, 152, 53, 142, 35],
  749: [70, 100, 70, 45, 55, 45],
  750: [100, 125, 100, 55, 85, 35],
  751: [38, 40, 52, 40, 72, 27],
  752: [68, 70, 92, 50, 132, 42],
  753: [40, 55, 35, 50, 35, 35],
  754: [70, 105, 90, 80, 90, 45],
  755: [40, 35, 55, 65, 75, 15],
  756: [60, 45, 80, 90, 100, 30],
  757: [48, 44, 40, 71, 40, 77],
  758: [68, 64, 60, 111, 60, 117],
  759: [70, 75, 50, 45, 50, 50],
  760: [120, 125, 80, 55, 60, 60],
  761: [42, 30, 38, 30, 38, 32],
  762: [52, 40, 48, 40, 48, 62],
  763: [72, 120, 98, 50, 98, 72],
  764: [51, 52, 90, 82, 110, 100],
  765: [90, 60, 80, 90, 110, 60],
  766: [100, 120, 90, 40, 60, 80],
  767: [25, 35, 40, 20, 30, 80],
  768: [75, 125, 140, 60, 90, 40],
  769: [55, 55, 80, 70, 45, 15],
  770: [85, 75, 110, 100, 75, 35],
  771: [55, 60, 130, 30, 130, 5],
  772: [95, 95, 95, 95, 95, 59],
  773: [95, 95, 95, 95, 95, 95],
  774: [60, 60, 100, 60, 100, 60],
  775: [65, 115, 65, 75, 95, 65],
  776: [60, 78, 135, 91, 85, 36],
  777: [65, 98, 63, 40, 73, 96],
  778: [55, 90, 80, 50, 105, 96],
  779: [68, 105, 70, 70, 70, 92],
  780: [78, 60, 85, 135, 91, 36],
  781: [70, 131, 100, 86, 90, 40],
  782: [45, 55, 65, 45, 45, 45],
  783: [55, 75, 90, 65, 70, 65],
  784: [75, 110, 125, 100, 105, 85],
  785: [70, 115, 85, 95, 75, 130],
  786: [70, 85, 75, 130, 115, 95],
  787: [70, 130, 115, 85, 95, 75],
  788: [70, 75, 115, 95, 130, 85],
  789: [43, 29, 31, 29, 31, 37],
  790: [43, 29, 131, 29, 131, 37],
  791: [137, 137, 107, 113, 89, 97],
  792: [137, 113, 89, 137, 107, 97],
  793: [109, 53, 47, 127, 131, 103],
  794: [107, 139, 139, 53, 53, 79],
  795: [71, 137, 37, 137, 37, 151],
  796: [83, 89, 71, 173, 71, 83],
  797: [97, 101, 103, 107, 101, 61],
  798: [59, 181, 131, 59, 31, 109],
  799: [223, 101, 53, 97, 53, 43],
  800: [97, 107, 101, 127, 89, 79],
  801: [80, 95, 115, 130, 115, 65],
  802: [90, 125, 80, 90, 90, 125],
  803: [67, 73, 67, 73, 67, 73],
  804: [73, 73, 73, 127, 73, 121],
  805: [61, 131, 211, 53, 101, 13],
  806: [53, 127, 53, 151, 79, 107],
  807: [88, 112, 75, 102, 80, 143],
  808: [46, 65, 65, 55, 35, 34],
  809: [135, 143, 143, 80, 65, 34],
  810: [50, 65, 50, 40, 40, 65],
  811: [70, 85, 70, 55, 60, 80],
  812: [100, 125, 90, 60, 70, 85],
  813: [50, 71, 40, 40, 40, 69],
  814: [65, 86, 60, 55, 60, 94],
  815: [80, 116, 75, 65, 75, 119],
  816: [50, 40, 40, 70, 40, 70],
  817: [65, 60, 55, 95, 55, 90],
  818: [70, 85, 65, 125, 65, 120],
  819: [70, 55, 55, 35, 35, 25],
  820: [120, 95, 95, 55, 75, 20],
  821: [38, 47, 35, 33, 35, 57],
  822: [68, 67, 55, 43, 55, 77],
  823: [98, 87, 105, 53, 85, 67],
  824: [25, 20, 20, 25, 45, 45],
  825: [50, 35, 80, 50, 90, 30],
  826: [60, 45, 110, 80, 120, 90],
  827: [40, 28, 28, 47, 52, 50],
  828: [70, 58, 58, 87, 92, 90],
  829: [40, 40, 60, 40, 60, 10],
  830: [60, 50, 90, 80, 120, 60],
  831: [42, 40, 55, 40, 45, 48],
  832: [72, 80, 100, 60, 90, 88],
  833: [50, 64, 50, 38, 38, 44],
  834: [90, 115, 90, 48, 68, 74],
  835: [59, 45, 50, 40, 50, 26],
  836: [69, 90, 60, 90, 60, 121],
  837: [30, 40, 50, 40, 50, 30],
  838: [80, 60, 90, 60, 70, 50],
  839: [110, 80, 120, 80, 90, 30],
  840: [40, 40, 80, 40, 40, 20],
  841: [70, 110, 80, 95, 60, 70],
  842: [110, 85, 80, 100, 80, 30],
  843: [52, 57, 75, 35, 50, 46],
  844: [72, 107, 125, 65, 70, 71],
  845: [70, 85, 55, 85, 95, 85],
  846: [41, 63, 40, 40, 30, 66],
  847: [61, 123, 60, 60, 50, 136],
  848: [40, 38, 35, 54, 35, 40],
  849: [75, 98, 70, 114, 70, 75],
  850: [50, 65, 45, 50, 50, 45],
  851: [100, 115, 65, 90, 90, 65],
  852: [50, 68, 60, 50, 50, 32],
  853: [80, 118, 90, 70, 80, 42],
  854: [40, 45, 45, 74, 54, 50],
  855: [60, 65, 65, 134, 114, 70],
  856: [42, 30, 45, 56, 53, 39],
  857: [57, 40, 65, 86, 73, 49],
  858: [57, 90, 95, 136, 103, 29],
  859: [45, 45, 30, 55, 40, 50],
  860: [65, 60, 45, 75, 55, 70],
  861: [95, 120, 65, 95, 75, 60],
  862: [93, 90, 101, 60, 81, 95],
  863: [70, 110, 100, 50, 60, 50],
  864: [60, 95, 50, 145, 130, 30],
  865: [62, 135, 95, 68, 82, 65],
  866: [80, 85, 75, 110, 100, 70],
  867: [58, 95, 145, 50, 105, 30],
  868: [45, 40, 40, 50, 61, 34],
  869: [65, 60, 75, 110, 121, 64],
  870: [65, 100, 100, 70, 60, 75],
  871: [48, 101, 95, 91, 85, 15],
  872: [30, 25, 35, 45, 30, 20],
  873: [70, 65, 60, 125, 90, 65],
  874: [100, 125, 135, 20, 20, 70],
  875: [75, 80, 110, 65, 90, 50],
  876: [60, 65, 55, 105, 95, 95],
  877: [58, 95, 58, 70, 58, 97],
  878: [72, 80, 49, 40, 49, 40],
  879: [122, 130, 69, 80, 69, 30],
  880: [90, 100, 90, 80, 70, 75],
  881: [90, 100, 90, 90, 80, 55],
  882: [90, 90, 100, 70, 80, 75],
  883: [90, 90, 100, 80, 90, 55],
  884: [70, 95, 115, 120, 50, 85],
  885: [28, 60, 30, 40, 30, 82],
  886: [68, 80, 50, 60, 50, 102],
  887: [88, 120, 75, 100, 75, 142],
  888: [92, 120, 115, 80, 115, 138],
  889: [92, 120, 115, 80, 115, 138],
  890: [140, 85, 95, 145, 95, 130],
  891: [60, 90, 60, 53, 50, 72],
  892: [100, 130, 100, 63, 60, 97],
  893: [105, 120, 105, 70, 95, 105],
  894: [80, 100, 50, 100, 50, 200],
  895: [200, 100, 50, 100, 50, 80],
  896: [100, 145, 130, 65, 110, 30],
  897: [100, 65, 60, 145, 80, 130],
  898: [100, 80, 80, 80, 80, 80],
  899: [103, 105, 72, 105, 75, 65],
  900: [70, 135, 95, 45, 70, 85],
  901: [130, 140, 105, 45, 80, 50],
  902: [120, 112, 65, 80, 75, 78],
  903: [80, 130, 60, 40, 80, 120],
  904: [85, 115, 95, 65, 65, 85],
  905: [74, 115, 70, 135, 80, 106],
  906: [40, 61, 54, 45, 45, 65],
  907: [61, 80, 63, 60, 63, 83],
  908: [76, 110, 70, 81, 70, 123],
  909: [67, 45, 59, 63, 40, 36],
  910: [81, 55, 78, 90, 58, 49],
  911: [104, 75, 100, 110, 75, 66],
  912: [55, 65, 45, 50, 45, 50],
  913: [70, 85, 65, 65, 60, 65],
  914: [85, 120, 80, 85, 75, 85],
  915: [54, 45, 40, 35, 45, 35],
  916: [110, 100, 75, 59, 80, 65],
  917: [35, 41, 45, 29, 40, 20],
  918: [60, 79, 92, 52, 86, 35],
  919: [33, 46, 40, 21, 25, 45],
  920: [71, 102, 78, 52, 55, 92],
  921: [45, 50, 20, 40, 25, 60],
  922: [60, 75, 40, 50, 40, 85],
  923: [70, 115, 70, 70, 60, 105],
  924: [50, 50, 45, 40, 45, 75],
  925: [74, 75, 70, 65, 75, 111],
  926: [37, 55, 70, 30, 55, 65],
  927: [57, 80, 115, 50, 80, 95],
  928: [41, 35, 45, 58, 51, 30],
  929: [52, 53, 60, 78, 78, 33],
  930: [78, 69, 90, 125, 109, 39],
  931: [82, 96, 51, 45, 51, 92],
  932: [55, 55, 75, 35, 35, 25],
  933: [60, 60, 100, 35, 65, 35],
  934: [100, 100, 130, 45, 90, 35],
  935: [40, 50, 40, 50, 40, 35],
  936: [85, 60, 100, 125, 80, 75],
  937: [75, 125, 80, 60, 100, 85],
  938: [61, 31, 41, 59, 35, 45],
  939: [109, 64, 91, 103, 83, 45],
  940: [40, 40, 35, 55, 40, 70],
  941: [70, 70, 60, 105, 60, 125],
  942: [60, 78, 60, 40, 51, 51],
  943: [80, 120, 90, 60, 70, 85],
  944: [40, 65, 35, 40, 35, 75],
  945: [63, 95, 65, 80, 72, 110],
  946: [40, 65, 30, 45, 35, 60],
  947: [55, 115, 70, 80, 70, 90],
  948: [40, 40, 35, 50, 100, 70],
  949: [80, 70, 65, 80, 120, 100],
  950: [70, 100, 115, 35, 55, 75],
  951: [50, 62, 40, 62, 40, 50],
  952: [65, 108, 65, 108, 65, 75],
  953: [41, 50, 60, 31, 58, 30],
  954: [75, 50, 85, 115, 100, 45],
  955: [30, 35, 30, 55, 30, 75],
  956: [95, 60, 60, 101, 60, 105],
  957: [50, 45, 45, 35, 64, 58],
  958: [65, 55, 55, 45, 82, 78],
  959: [85, 75, 77, 70, 105, 94],
  960: [10, 55, 25, 35, 25, 95],
  961: [35, 100, 50, 50, 70, 120],
  962: [70, 103, 85, 60, 85, 82],
  963: [70, 45, 40, 45, 40, 75],
  964: [100, 70, 72, 53, 62, 100],
  965: [45, 70, 63, 30, 45, 47],
  966: [80, 119, 90, 54, 67, 90],
  967: [70, 95, 65, 85, 65, 121],
  968: [70, 85, 145, 60, 55, 65],
  969: [48, 35, 42, 105, 60, 60],
  970: [83, 55, 90, 130, 81, 86],
  971: [50, 61, 60, 30, 55, 34],
  972: [72, 101, 100, 50, 97, 68],
  973: [82, 115, 74, 75, 64, 90],
  974: [108, 68, 45, 30, 40, 43],
  975: [170, 113, 65, 45, 55, 73],
  976: [90, 102, 73, 78, 65, 70],
  977: [150, 100, 115, 65, 65, 35],
  978: [68, 50, 60, 120, 95, 82],
  979: [110, 115, 80, 50, 90, 90],
  980: [130, 75, 60, 45, 100, 20],
  981: [120, 90, 70, 110, 70, 60],
  982: [125, 100, 80, 85, 75, 55],
  983: [100, 135, 120, 60, 85, 50],
  984: [115, 131, 131, 53, 53, 87],
  985: [115, 65, 99, 65, 115, 111],
  986: [111, 127, 99, 79, 99, 55],
  987: [55, 55, 55, 135, 135, 135],
  988: [85, 135, 79, 85, 105, 81],
  989: [85, 81, 97, 121, 85, 101],
  990: [90, 112, 120, 72, 70, 106],
  991: [56, 80, 114, 124, 60, 136],
  992: [154, 140, 108, 50, 68, 50],
  993: [94, 80, 86, 122, 80, 108],
  994: [80, 70, 60, 140, 110, 110],
  995: [100, 134, 110, 70, 84, 72],
  996: [65, 75, 45, 35, 45, 55],
  997: [90, 95, 66, 45, 65, 62],
  998: [115, 145, 92, 75, 86, 87],
  999: [45, 30, 70, 75, 70, 10],
  1e3: [87, 60, 95, 133, 91, 84],
  1001: [85, 85, 100, 95, 135, 70],
  1002: [80, 120, 80, 90, 65, 135],
  1003: [155, 110, 125, 55, 80, 45],
  1004: [55, 80, 80, 135, 120, 100],
  1005: [105, 139, 71, 55, 101, 119],
  1006: [74, 130, 90, 120, 60, 116],
  1007: [100, 135, 115, 85, 100, 135],
  1008: [100, 85, 100, 135, 115, 135],
  1009: [99, 83, 91, 125, 83, 109],
  1010: [90, 130, 88, 70, 108, 104],
  1011: [80, 80, 110, 95, 80, 40],
  1012: [40, 45, 45, 74, 54, 50],
  1013: [71, 60, 106, 121, 80, 70],
  1014: [88, 128, 115, 58, 86, 80],
  1015: [88, 75, 66, 130, 90, 106],
  1016: [88, 91, 82, 70, 125, 99],
  1017: [80, 120, 84, 60, 96, 110],
  1018: [90, 105, 130, 125, 65, 85],
  1019: [106, 80, 110, 120, 80, 44],
  1020: [105, 115, 121, 65, 93, 91],
  1021: [125, 73, 91, 137, 89, 75],
  1022: [90, 120, 80, 68, 108, 124],
  1023: [90, 72, 100, 122, 108, 98],
  1024: [90, 65, 85, 65, 85, 60],
  1025: [88, 88, 160, 88, 88, 88]
};
var AUTO_PHYS = {
  1: { h: 0.7, w: 6.9 },
  2: { h: 1, w: 13 },
  3: { h: 2, w: 100 },
  4: { h: 0.6, w: 8.5 },
  5: { h: 1.1, w: 19 },
  6: { h: 1.7, w: 90.5 },
  7: { h: 0.5, w: 9 },
  8: { h: 1, w: 22.5 },
  9: { h: 1.6, w: 85.5 },
  10: { h: 0.3, w: 2.9 },
  11: { h: 0.7, w: 9.9 },
  12: { h: 1.1, w: 32 },
  13: { h: 0.3, w: 3.2 },
  14: { h: 0.6, w: 10 },
  15: { h: 1, w: 29.5 },
  16: { h: 0.3, w: 1.8 },
  17: { h: 1.1, w: 30 },
  18: { h: 1.5, w: 39.5 },
  19: { h: 0.3, w: 3.5 },
  20: { h: 0.7, w: 18.5 },
  21: { h: 0.3, w: 2 },
  22: { h: 1.2, w: 38 },
  23: { h: 2, w: 6.9 },
  24: { h: 3.5, w: 65 },
  25: { h: 0.4, w: 6 },
  26: { h: 0.8, w: 30 },
  27: { h: 0.6, w: 12 },
  28: { h: 1, w: 29.5 },
  29: { h: 0.4, w: 7 },
  30: { h: 0.8, w: 20 },
  31: { h: 1.3, w: 60 },
  32: { h: 0.5, w: 9 },
  33: { h: 0.9, w: 19.5 },
  34: { h: 1.4, w: 62 },
  35: { h: 0.6, w: 7.5 },
  36: { h: 1.3, w: 40 },
  37: { h: 0.6, w: 9.9 },
  38: { h: 1.1, w: 19.9 },
  39: { h: 0.5, w: 5.5 },
  40: { h: 1, w: 12 },
  41: { h: 0.8, w: 7.5 },
  42: { h: 1.6, w: 55 },
  43: { h: 0.5, w: 5.4 },
  44: { h: 0.8, w: 8.6 },
  45: { h: 1.2, w: 18.6 },
  46: { h: 0.3, w: 5.4 },
  47: { h: 1, w: 29.5 },
  48: { h: 1, w: 30 },
  49: { h: 1.5, w: 12.5 },
  50: { h: 0.2, w: 0.8 },
  51: { h: 0.7, w: 33.3 },
  52: { h: 0.4, w: 4.2 },
  53: { h: 1, w: 32 },
  54: { h: 0.8, w: 19.6 },
  55: { h: 1.7, w: 76.6 },
  56: { h: 0.5, w: 28 },
  57: { h: 1, w: 32 },
  58: { h: 0.7, w: 19 },
  59: { h: 1.9, w: 155 },
  60: { h: 0.6, w: 12.4 },
  61: { h: 1, w: 20 },
  62: { h: 1.3, w: 54 },
  63: { h: 0.9, w: 19.5 },
  64: { h: 1.3, w: 56.5 },
  65: { h: 1.5, w: 48 },
  66: { h: 0.8, w: 19.5 },
  67: { h: 1.5, w: 70.5 },
  68: { h: 1.6, w: 130 },
  69: { h: 0.7, w: 4 },
  70: { h: 1, w: 6.4 },
  71: { h: 1.7, w: 15.5 },
  72: { h: 0.9, w: 45.5 },
  73: { h: 1.6, w: 55 },
  74: { h: 0.4, w: 20 },
  75: { h: 1, w: 105 },
  76: { h: 1.4, w: 300 },
  77: { h: 1, w: 30 },
  78: { h: 1.7, w: 95 },
  79: { h: 1.2, w: 36 },
  80: { h: 1.6, w: 78.5 },
  81: { h: 0.3, w: 6 },
  82: { h: 1, w: 60 },
  83: { h: 0.8, w: 15 },
  84: { h: 1.4, w: 39.2 },
  85: { h: 1.8, w: 85.2 },
  86: { h: 1.1, w: 90 },
  87: { h: 1.7, w: 120 },
  88: { h: 0.9, w: 30 },
  89: { h: 1.2, w: 30 },
  90: { h: 0.3, w: 4 },
  91: { h: 1.5, w: 132.5 },
  92: { h: 1.3, w: 0.1 },
  93: { h: 1.6, w: 0.1 },
  94: { h: 1.5, w: 40.5 },
  95: { h: 8.8, w: 210 },
  96: { h: 1, w: 32.4 },
  97: { h: 1.6, w: 75.6 },
  98: { h: 0.4, w: 6.5 },
  99: { h: 1.3, w: 60 },
  100: { h: 0.5, w: 10.4 },
  101: { h: 1.2, w: 66.6 },
  102: { h: 0.4, w: 2.5 },
  103: { h: 2, w: 120 },
  104: { h: 0.4, w: 6.5 },
  105: { h: 1, w: 45 },
  106: { h: 1.5, w: 49.8 },
  107: { h: 1.4, w: 50.2 },
  108: { h: 1.2, w: 65.5 },
  109: { h: 0.6, w: 1 },
  110: { h: 1.2, w: 9.5 },
  111: { h: 1, w: 115 },
  112: { h: 1.9, w: 120 },
  113: { h: 1.1, w: 34.6 },
  114: { h: 1, w: 35 },
  115: { h: 2.2, w: 80 },
  116: { h: 0.4, w: 8 },
  117: { h: 1.2, w: 25 },
  118: { h: 0.6, w: 15 },
  119: { h: 1.3, w: 39 },
  120: { h: 0.8, w: 34.5 },
  121: { h: 1.1, w: 80 },
  122: { h: 1.3, w: 54.5 },
  123: { h: 1.5, w: 56 },
  124: { h: 1.4, w: 40.6 },
  125: { h: 1.1, w: 30 },
  126: { h: 1.3, w: 44.5 },
  127: { h: 1.5, w: 55 },
  128: { h: 1.4, w: 88.4 },
  129: { h: 0.9, w: 10 },
  130: { h: 6.5, w: 235 },
  131: { h: 2.5, w: 220 },
  132: { h: 0.3, w: 4 },
  133: { h: 0.3, w: 6.5 },
  134: { h: 1, w: 29 },
  135: { h: 0.8, w: 24.5 },
  136: { h: 0.9, w: 25 },
  137: { h: 0.8, w: 36.5 },
  138: { h: 0.4, w: 7.5 },
  139: { h: 1, w: 35 },
  140: { h: 0.5, w: 11.5 },
  141: { h: 1.3, w: 40.5 },
  142: { h: 1.8, w: 59 },
  143: { h: 2.1, w: 460 },
  144: { h: 1.7, w: 55.4 },
  145: { h: 1.6, w: 52.6 },
  146: { h: 2, w: 60 },
  147: { h: 1.8, w: 3.3 },
  148: { h: 4, w: 16.5 },
  149: { h: 2.2, w: 210 },
  150: { h: 2, w: 122 },
  151: { h: 0.4, w: 4 },
  152: { h: 0.9, w: 6.4 },
  153: { h: 1.2, w: 15.8 },
  154: { h: 1.8, w: 100.5 },
  155: { h: 0.5, w: 7.9 },
  156: { h: 0.9, w: 19 },
  157: { h: 1.7, w: 79.5 },
  158: { h: 0.6, w: 9.5 },
  159: { h: 1.1, w: 25 },
  160: { h: 2.3, w: 88.8 },
  161: { h: 0.8, w: 6 },
  162: { h: 1.8, w: 32.5 },
  163: { h: 0.7, w: 21.2 },
  164: { h: 1.6, w: 40.8 },
  165: { h: 1, w: 10.8 },
  166: { h: 1.4, w: 35.6 },
  167: { h: 0.5, w: 8.5 },
  168: { h: 1.1, w: 33.5 },
  169: { h: 1.8, w: 75 },
  170: { h: 0.5, w: 12 },
  171: { h: 1.2, w: 22.5 },
  172: { h: 0.3, w: 2 },
  173: { h: 0.3, w: 3 },
  174: { h: 0.3, w: 1 },
  175: { h: 0.3, w: 1.5 },
  176: { h: 0.6, w: 3.2 },
  177: { h: 0.2, w: 2 },
  178: { h: 1.5, w: 15 },
  179: { h: 0.6, w: 7.8 },
  180: { h: 0.8, w: 13.3 },
  181: { h: 1.4, w: 61.5 },
  182: { h: 0.4, w: 5.8 },
  183: { h: 0.4, w: 8.5 },
  184: { h: 0.8, w: 28.5 },
  185: { h: 1.2, w: 38 },
  186: { h: 1.1, w: 33.9 },
  187: { h: 0.4, w: 0.5 },
  188: { h: 0.6, w: 1 },
  189: { h: 0.8, w: 3 },
  190: { h: 0.8, w: 11.5 },
  191: { h: 0.3, w: 1.8 },
  192: { h: 0.8, w: 8.5 },
  193: { h: 1.2, w: 38 },
  194: { h: 0.4, w: 8.5 },
  195: { h: 1.4, w: 75 },
  196: { h: 0.9, w: 26.5 },
  197: { h: 1, w: 27 },
  198: { h: 0.5, w: 2.1 },
  199: { h: 2, w: 79.5 },
  200: { h: 0.7, w: 1 },
  201: { h: 0.5, w: 5 },
  202: { h: 1.3, w: 28.5 },
  203: { h: 1.5, w: 41.5 },
  204: { h: 0.6, w: 7.2 },
  205: { h: 1.2, w: 125.8 },
  206: { h: 1.5, w: 14 },
  207: { h: 1.1, w: 64.8 },
  208: { h: 9.2, w: 400 },
  209: { h: 0.6, w: 7.8 },
  210: { h: 1.4, w: 48.7 },
  211: { h: 0.5, w: 3.9 },
  212: { h: 1.8, w: 118 },
  213: { h: 0.6, w: 20.5 },
  214: { h: 1.5, w: 54 },
  215: { h: 0.9, w: 28 },
  216: { h: 0.6, w: 8.8 },
  217: { h: 1.8, w: 125.8 },
  218: { h: 0.7, w: 35 },
  219: { h: 0.8, w: 55 },
  220: { h: 0.4, w: 6.5 },
  221: { h: 1.1, w: 55.8 },
  222: { h: 0.6, w: 5 },
  223: { h: 0.6, w: 12 },
  224: { h: 0.9, w: 28.5 },
  225: { h: 0.9, w: 16 },
  226: { h: 2.1, w: 220 },
  227: { h: 1.7, w: 50.5 },
  228: { h: 0.6, w: 10.8 },
  229: { h: 1.4, w: 35 },
  230: { h: 1.8, w: 152 },
  231: { h: 0.5, w: 33.5 },
  232: { h: 1.1, w: 120 },
  233: { h: 0.6, w: 32.5 },
  234: { h: 1.4, w: 71.2 },
  235: { h: 1.2, w: 58 },
  236: { h: 0.7, w: 21 },
  237: { h: 1.4, w: 48 },
  238: { h: 0.4, w: 6 },
  239: { h: 0.6, w: 23.5 },
  240: { h: 0.7, w: 21.4 },
  241: { h: 1.2, w: 75.5 },
  242: { h: 1.5, w: 46.8 },
  243: { h: 1.9, w: 178 },
  244: { h: 2.1, w: 198 },
  245: { h: 2, w: 187 },
  246: { h: 0.6, w: 72 },
  247: { h: 1.2, w: 152 },
  248: { h: 2, w: 202 },
  249: { h: 5.2, w: 216 },
  250: { h: 3.8, w: 199 },
  251: { h: 0.6, w: 5 },
  252: { h: 0.5, w: 5 },
  253: { h: 0.9, w: 21.6 },
  254: { h: 1.7, w: 52.2 },
  255: { h: 0.4, w: 2.5 },
  256: { h: 0.9, w: 19.5 },
  257: { h: 1.9, w: 52 },
  258: { h: 0.4, w: 7.6 },
  259: { h: 0.7, w: 28 },
  260: { h: 1.5, w: 81.9 },
  261: { h: 0.5, w: 13.6 },
  262: { h: 1, w: 37 },
  263: { h: 0.4, w: 17.5 },
  264: { h: 0.5, w: 32.5 },
  265: { h: 0.3, w: 3.6 },
  266: { h: 0.6, w: 10 },
  267: { h: 1, w: 28.4 },
  268: { h: 0.7, w: 11.5 },
  269: { h: 1.2, w: 31.6 },
  270: { h: 0.5, w: 2.6 },
  271: { h: 1.2, w: 32.5 },
  272: { h: 1.5, w: 55 },
  273: { h: 0.5, w: 4 },
  274: { h: 1, w: 28 },
  275: { h: 1.3, w: 59.6 },
  276: { h: 0.3, w: 2.3 },
  277: { h: 0.7, w: 19.8 },
  278: { h: 0.6, w: 9.5 },
  279: { h: 1.2, w: 28 },
  280: { h: 0.4, w: 6.6 },
  281: { h: 0.8, w: 20.2 },
  282: { h: 1.6, w: 48.4 },
  283: { h: 0.5, w: 1.7 },
  284: { h: 0.8, w: 3.6 },
  285: { h: 0.4, w: 4.5 },
  286: { h: 1.2, w: 39.2 },
  287: { h: 0.8, w: 24 },
  288: { h: 1.4, w: 46.5 },
  289: { h: 2, w: 130.5 },
  290: { h: 0.5, w: 5.5 },
  291: { h: 0.8, w: 12 },
  292: { h: 0.8, w: 1.2 },
  293: { h: 0.6, w: 16.3 },
  294: { h: 1, w: 40.5 },
  295: { h: 1.5, w: 84 },
  296: { h: 1, w: 86.4 },
  297: { h: 2.3, w: 253.8 },
  298: { h: 0.2, w: 2 },
  299: { h: 1, w: 97 },
  300: { h: 0.6, w: 11 },
  301: { h: 1.1, w: 32.6 },
  302: { h: 0.5, w: 11 },
  303: { h: 0.6, w: 11.5 },
  304: { h: 0.4, w: 60 },
  305: { h: 0.9, w: 120 },
  306: { h: 2.1, w: 360 },
  307: { h: 0.6, w: 11.2 },
  308: { h: 1.3, w: 31.5 },
  309: { h: 0.6, w: 15.2 },
  310: { h: 1.5, w: 40.2 },
  311: { h: 0.4, w: 4.2 },
  312: { h: 0.4, w: 4.2 },
  313: { h: 0.7, w: 17.7 },
  314: { h: 0.6, w: 17.7 },
  315: { h: 0.3, w: 2 },
  316: { h: 0.4, w: 10.3 },
  317: { h: 1.7, w: 80 },
  318: { h: 0.8, w: 20.8 },
  319: { h: 1.8, w: 88.8 },
  320: { h: 2, w: 130 },
  321: { h: 14.5, w: 398 },
  322: { h: 0.7, w: 24 },
  323: { h: 1.9, w: 220 },
  324: { h: 0.5, w: 80.4 },
  325: { h: 0.7, w: 30.6 },
  326: { h: 0.9, w: 71.5 },
  327: { h: 1.1, w: 5 },
  328: { h: 0.7, w: 15 },
  329: { h: 1.1, w: 15.3 },
  330: { h: 2, w: 82 },
  331: { h: 0.4, w: 51.3 },
  332: { h: 1.3, w: 77.4 },
  333: { h: 0.4, w: 1.2 },
  334: { h: 1.1, w: 20.6 },
  335: { h: 1.3, w: 40.3 },
  336: { h: 2.7, w: 52.5 },
  337: { h: 1, w: 168 },
  338: { h: 1.2, w: 154 },
  339: { h: 0.4, w: 1.9 },
  340: { h: 0.9, w: 23.6 },
  341: { h: 0.6, w: 11.5 },
  342: { h: 1.1, w: 32.8 },
  343: { h: 0.5, w: 21.5 },
  344: { h: 1.5, w: 108 },
  345: { h: 1, w: 23.8 },
  346: { h: 1.5, w: 60.4 },
  347: { h: 0.7, w: 12.5 },
  348: { h: 1.5, w: 68.2 },
  349: { h: 0.6, w: 7.4 },
  350: { h: 6.2, w: 162 },
  351: { h: 0.3, w: 0.8 },
  352: { h: 1, w: 22 },
  353: { h: 0.6, w: 2.3 },
  354: { h: 1.1, w: 12.5 },
  355: { h: 0.8, w: 15 },
  356: { h: 1.6, w: 30.6 },
  357: { h: 2, w: 100 },
  358: { h: 0.6, w: 1 },
  359: { h: 1.2, w: 47 },
  360: { h: 0.6, w: 14 },
  361: { h: 0.7, w: 16.8 },
  362: { h: 1.5, w: 256.5 },
  363: { h: 0.8, w: 39.5 },
  364: { h: 1.1, w: 87.6 },
  365: { h: 1.4, w: 150.6 },
  366: { h: 0.4, w: 52.5 },
  367: { h: 1.7, w: 27 },
  368: { h: 1.8, w: 22.6 },
  369: { h: 1, w: 23.4 },
  370: { h: 0.6, w: 8.7 },
  371: { h: 0.6, w: 42.1 },
  372: { h: 1.1, w: 110.5 },
  373: { h: 1.5, w: 102.6 },
  374: { h: 0.6, w: 95.2 },
  375: { h: 1.2, w: 202.5 },
  376: { h: 1.6, w: 550 },
  377: { h: 1.7, w: 230 },
  378: { h: 1.8, w: 175 },
  379: { h: 1.9, w: 205 },
  380: { h: 1.4, w: 40 },
  381: { h: 2, w: 60 },
  382: { h: 4.5, w: 352 },
  383: { h: 3.5, w: 950 },
  384: { h: 7, w: 206.5 },
  385: { h: 0.3, w: 1.1 },
  386: { h: 1.7, w: 60.8 },
  387: { h: 0.4, w: 10.2 },
  388: { h: 1.1, w: 97 },
  389: { h: 2.2, w: 310 },
  390: { h: 0.5, w: 6.2 },
  391: { h: 0.9, w: 22 },
  392: { h: 1.2, w: 55 },
  393: { h: 0.4, w: 5.2 },
  394: { h: 0.8, w: 23 },
  395: { h: 1.7, w: 84.5 },
  396: { h: 0.3, w: 2 },
  397: { h: 0.6, w: 15.5 },
  398: { h: 1.2, w: 24.9 },
  399: { h: 0.5, w: 20 },
  400: { h: 1, w: 31.5 },
  401: { h: 0.3, w: 2.2 },
  402: { h: 1, w: 25.5 },
  403: { h: 0.5, w: 9.5 },
  404: { h: 0.9, w: 30.5 },
  405: { h: 1.4, w: 42 },
  406: { h: 0.2, w: 1.2 },
  407: { h: 0.9, w: 14.5 },
  408: { h: 0.9, w: 31.5 },
  409: { h: 1.6, w: 102.5 },
  410: { h: 0.5, w: 57 },
  411: { h: 1.3, w: 149.5 },
  412: { h: 0.2, w: 3.4 },
  413: { h: 0.5, w: 6.5 },
  414: { h: 0.9, w: 23.3 },
  415: { h: 0.3, w: 5.5 },
  416: { h: 1.2, w: 38.5 },
  417: { h: 0.4, w: 3.9 },
  418: { h: 0.7, w: 29.5 },
  419: { h: 1.1, w: 33.5 },
  420: { h: 0.4, w: 3.3 },
  421: { h: 0.5, w: 9.3 },
  422: { h: 0.3, w: 6.3 },
  423: { h: 0.9, w: 29.9 },
  424: { h: 1.2, w: 20.3 },
  425: { h: 0.4, w: 1.2 },
  426: { h: 1.2, w: 15 },
  427: { h: 0.4, w: 5.5 },
  428: { h: 1.2, w: 33.3 },
  429: { h: 0.9, w: 4.4 },
  430: { h: 0.9, w: 27.3 },
  431: { h: 0.5, w: 3.9 },
  432: { h: 1, w: 43.8 },
  433: { h: 0.2, w: 0.6 },
  434: { h: 0.4, w: 19.2 },
  435: { h: 1, w: 38 },
  436: { h: 0.5, w: 60.5 },
  437: { h: 1.3, w: 187 },
  438: { h: 0.5, w: 15 },
  439: { h: 0.6, w: 13 },
  440: { h: 0.6, w: 24.4 },
  441: { h: 0.5, w: 1.9 },
  442: { h: 1, w: 108 },
  443: { h: 0.7, w: 20.5 },
  444: { h: 1.4, w: 56 },
  445: { h: 1.9, w: 95 },
  446: { h: 0.6, w: 105 },
  447: { h: 0.7, w: 20.2 },
  448: { h: 1.2, w: 54 },
  449: { h: 0.8, w: 49.5 },
  450: { h: 2, w: 300 },
  451: { h: 0.8, w: 12 },
  452: { h: 1.3, w: 61.5 },
  453: { h: 0.7, w: 23 },
  454: { h: 1.3, w: 44.4 },
  455: { h: 1.4, w: 27 },
  456: { h: 0.4, w: 7 },
  457: { h: 1.2, w: 24 },
  458: { h: 1, w: 65 },
  459: { h: 1, w: 50.5 },
  460: { h: 2.2, w: 135.5 },
  461: { h: 1.1, w: 34 },
  462: { h: 1.2, w: 180 },
  463: { h: 1.7, w: 140 },
  464: { h: 2.4, w: 282.8 },
  465: { h: 2, w: 128.6 },
  466: { h: 1.8, w: 138.6 },
  467: { h: 1.6, w: 68 },
  468: { h: 1.5, w: 38 },
  469: { h: 1.9, w: 51.5 },
  470: { h: 1, w: 25.5 },
  471: { h: 0.8, w: 25.9 },
  472: { h: 2, w: 42.5 },
  473: { h: 2.5, w: 291 },
  474: { h: 0.9, w: 34 },
  475: { h: 1.6, w: 52 },
  476: { h: 1.4, w: 340 },
  477: { h: 2.2, w: 106.6 },
  478: { h: 1.3, w: 26.6 },
  479: { h: 0.3, w: 0.3 },
  480: { h: 0.3, w: 0.3 },
  481: { h: 0.3, w: 0.3 },
  482: { h: 0.3, w: 0.3 },
  483: { h: 5.4, w: 683 },
  484: { h: 4.2, w: 336 },
  485: { h: 1.7, w: 430 },
  486: { h: 3.7, w: 420 },
  487: { h: 4.5, w: 750 },
  488: { h: 1.5, w: 85.6 },
  489: { h: 0.4, w: 3.1 },
  490: { h: 0.3, w: 1.4 },
  491: { h: 1.5, w: 50.5 },
  492: { h: 0.2, w: 2.1 },
  493: { h: 3.2, w: 320 },
  494: { h: 0.4, w: 4 },
  495: { h: 0.6, w: 8.1 },
  496: { h: 0.8, w: 16 },
  497: { h: 3.3, w: 63 },
  498: { h: 0.5, w: 9.9 },
  499: { h: 1, w: 55.5 },
  500: { h: 1.6, w: 150 },
  501: { h: 0.5, w: 5.9 },
  502: { h: 0.8, w: 24.5 },
  503: { h: 1.5, w: 94.6 },
  504: { h: 0.5, w: 11.6 },
  505: { h: 1.1, w: 27 },
  506: { h: 0.4, w: 4.1 },
  507: { h: 0.9, w: 14.7 },
  508: { h: 1.2, w: 61 },
  509: { h: 0.4, w: 10.1 },
  510: { h: 1.1, w: 37.5 },
  511: { h: 0.6, w: 10.5 },
  512: { h: 1.1, w: 30.5 },
  513: { h: 0.6, w: 11 },
  514: { h: 1, w: 28 },
  515: { h: 0.6, w: 13.5 },
  516: { h: 1, w: 29 },
  517: { h: 0.6, w: 23.3 },
  518: { h: 1.1, w: 60.5 },
  519: { h: 0.3, w: 2.1 },
  520: { h: 0.6, w: 15 },
  521: { h: 1.2, w: 29 },
  522: { h: 0.8, w: 29.8 },
  523: { h: 1.6, w: 79.5 },
  524: { h: 0.4, w: 18 },
  525: { h: 0.9, w: 102 },
  526: { h: 1.7, w: 260 },
  527: { h: 0.4, w: 2.1 },
  528: { h: 0.9, w: 10.5 },
  529: { h: 0.3, w: 8.5 },
  530: { h: 0.7, w: 40.4 },
  531: { h: 1.1, w: 31 },
  532: { h: 0.6, w: 12.5 },
  533: { h: 1.2, w: 40 },
  534: { h: 1.4, w: 87 },
  535: { h: 0.5, w: 4.5 },
  536: { h: 0.8, w: 17 },
  537: { h: 1.5, w: 62 },
  538: { h: 1.3, w: 55.5 },
  539: { h: 1.4, w: 51 },
  540: { h: 0.3, w: 2.5 },
  541: { h: 0.5, w: 7.3 },
  542: { h: 1.2, w: 20.5 },
  543: { h: 0.4, w: 5.3 },
  544: { h: 1.2, w: 58.5 },
  545: { h: 2.5, w: 200.5 },
  546: { h: 0.3, w: 0.6 },
  547: { h: 0.7, w: 6.6 },
  548: { h: 0.5, w: 6.6 },
  549: { h: 1.1, w: 16.3 },
  550: { h: 1, w: 18 },
  551: { h: 0.7, w: 15.2 },
  552: { h: 1, w: 33.4 },
  553: { h: 1.5, w: 96.3 },
  554: { h: 0.6, w: 37.5 },
  555: { h: 1.3, w: 92.9 },
  556: { h: 1, w: 28 },
  557: { h: 0.3, w: 14.5 },
  558: { h: 1.4, w: 200 },
  559: { h: 0.6, w: 11.8 },
  560: { h: 1.1, w: 30 },
  561: { h: 1.4, w: 14 },
  562: { h: 0.5, w: 1.5 },
  563: { h: 1.7, w: 76.5 },
  564: { h: 0.7, w: 16.5 },
  565: { h: 1.2, w: 81 },
  566: { h: 0.5, w: 9.5 },
  567: { h: 1.4, w: 32 },
  568: { h: 0.6, w: 31 },
  569: { h: 1.9, w: 107.3 },
  570: { h: 0.7, w: 12.5 },
  571: { h: 1.6, w: 81.1 },
  572: { h: 0.4, w: 5.8 },
  573: { h: 0.5, w: 7.5 },
  574: { h: 0.4, w: 5.8 },
  575: { h: 0.7, w: 18 },
  576: { h: 1.5, w: 44 },
  577: { h: 0.3, w: 1 },
  578: { h: 0.6, w: 8 },
  579: { h: 1, w: 20.1 },
  580: { h: 0.5, w: 5.5 },
  581: { h: 1.3, w: 24.2 },
  582: { h: 0.4, w: 5.7 },
  583: { h: 1.1, w: 41 },
  584: { h: 1.3, w: 57.5 },
  585: { h: 0.6, w: 19.5 },
  586: { h: 1.9, w: 92.5 },
  587: { h: 0.4, w: 5 },
  588: { h: 0.5, w: 5.9 },
  589: { h: 1, w: 33 },
  590: { h: 0.2, w: 1 },
  591: { h: 0.6, w: 10.5 },
  592: { h: 1.2, w: 33 },
  593: { h: 2.2, w: 135 },
  594: { h: 1.2, w: 31.6 },
  595: { h: 0.1, w: 0.6 },
  596: { h: 0.8, w: 14.3 },
  597: { h: 0.6, w: 18.8 },
  598: { h: 1, w: 110 },
  599: { h: 0.3, w: 21 },
  600: { h: 0.6, w: 51 },
  601: { h: 0.6, w: 81 },
  602: { h: 0.2, w: 0.3 },
  603: { h: 1.2, w: 22 },
  604: { h: 2.1, w: 80.5 },
  605: { h: 0.5, w: 9 },
  606: { h: 1, w: 34.5 },
  607: { h: 0.3, w: 3.1 },
  608: { h: 0.6, w: 13 },
  609: { h: 1, w: 34.3 },
  610: { h: 0.6, w: 18 },
  611: { h: 1, w: 36 },
  612: { h: 1.8, w: 105.5 },
  613: { h: 0.5, w: 8.5 },
  614: { h: 2.6, w: 260 },
  615: { h: 1.1, w: 148 },
  616: { h: 0.4, w: 7.7 },
  617: { h: 0.8, w: 25.3 },
  618: { h: 0.7, w: 11 },
  619: { h: 0.9, w: 20 },
  620: { h: 1.4, w: 35.5 },
  621: { h: 1.6, w: 139 },
  622: { h: 1, w: 92 },
  623: { h: 2.8, w: 330 },
  624: { h: 0.5, w: 10.2 },
  625: { h: 1.6, w: 70 },
  626: { h: 1.6, w: 94.6 },
  627: { h: 0.5, w: 10.5 },
  628: { h: 1.5, w: 41 },
  629: { h: 0.5, w: 9 },
  630: { h: 1.2, w: 39.5 },
  631: { h: 1.4, w: 58 },
  632: { h: 0.3, w: 33 },
  633: { h: 0.8, w: 17.3 },
  634: { h: 1.4, w: 50 },
  635: { h: 1.8, w: 160 },
  636: { h: 1.1, w: 28.8 },
  637: { h: 1.6, w: 46 },
  638: { h: 2.1, w: 250 },
  639: { h: 1.9, w: 260 },
  640: { h: 2, w: 200 },
  641: { h: 1.5, w: 63 },
  642: { h: 1.5, w: 61 },
  643: { h: 3.2, w: 330 },
  644: { h: 2.9, w: 345 },
  645: { h: 1.5, w: 68 },
  646: { h: 3, w: 325 },
  647: { h: 1.4, w: 48.5 },
  648: { h: 0.6, w: 6.5 },
  649: { h: 1.5, w: 82.5 },
  650: { h: 0.4, w: 9 },
  651: { h: 0.7, w: 29 },
  652: { h: 1.6, w: 90 },
  653: { h: 0.4, w: 9.4 },
  654: { h: 1, w: 14.5 },
  655: { h: 1.5, w: 39 },
  656: { h: 0.3, w: 7 },
  657: { h: 0.6, w: 10.9 },
  658: { h: 1.5, w: 40 },
  659: { h: 0.4, w: 5 },
  660: { h: 1, w: 42.4 },
  661: { h: 0.3, w: 1.7 },
  662: { h: 0.7, w: 16 },
  663: { h: 1.2, w: 24.5 },
  664: { h: 0.3, w: 2.5 },
  665: { h: 0.3, w: 8.4 },
  666: { h: 1.2, w: 17 },
  667: { h: 0.6, w: 13.5 },
  668: { h: 1.5, w: 81.5 },
  669: { h: 0.1, w: 0.1 },
  670: { h: 0.2, w: 0.9 },
  671: { h: 1.1, w: 10 },
  672: { h: 0.9, w: 31 },
  673: { h: 1.7, w: 91 },
  674: { h: 0.6, w: 8 },
  675: { h: 2.1, w: 136 },
  676: { h: 1.2, w: 28 },
  677: { h: 0.3, w: 3.5 },
  678: { h: 0.6, w: 8.5 },
  679: { h: 0.8, w: 2 },
  680: { h: 0.8, w: 4.5 },
  681: { h: 1.7, w: 53 },
  682: { h: 0.2, w: 0.5 },
  683: { h: 0.8, w: 15.5 },
  684: { h: 0.4, w: 3.5 },
  685: { h: 0.8, w: 5 },
  686: { h: 0.4, w: 3.5 },
  687: { h: 1.5, w: 47 },
  688: { h: 0.5, w: 31 },
  689: { h: 1.3, w: 96 },
  690: { h: 0.5, w: 7.3 },
  691: { h: 1.8, w: 81.5 },
  692: { h: 0.5, w: 8.3 },
  693: { h: 1.3, w: 35.3 },
  694: { h: 0.5, w: 6 },
  695: { h: 1, w: 21 },
  696: { h: 0.8, w: 26 },
  697: { h: 2.5, w: 270 },
  698: { h: 1.3, w: 25.2 },
  699: { h: 2.7, w: 225 },
  700: { h: 1, w: 23.5 },
  701: { h: 0.8, w: 21.5 },
  702: { h: 0.2, w: 2.2 },
  703: { h: 0.3, w: 5.7 },
  704: { h: 0.3, w: 2.8 },
  705: { h: 0.8, w: 17.5 },
  706: { h: 2, w: 150.5 },
  707: { h: 0.2, w: 3 },
  708: { h: 0.4, w: 7 },
  709: { h: 1.5, w: 71 },
  710: { h: 0.4, w: 5 },
  711: { h: 0.9, w: 12.5 },
  712: { h: 1, w: 99.5 },
  713: { h: 2, w: 505 },
  714: { h: 0.5, w: 8 },
  715: { h: 1.5, w: 85 },
  716: { h: 3, w: 215 },
  717: { h: 5.8, w: 203 },
  718: { h: 5, w: 305 },
  719: { h: 0.7, w: 8.8 },
  720: { h: 0.5, w: 9 },
  721: { h: 1.7, w: 195 },
  722: { h: 0.3, w: 1.5 },
  723: { h: 0.7, w: 16 },
  724: { h: 1.6, w: 36.6 },
  725: { h: 0.4, w: 4.3 },
  726: { h: 0.7, w: 25 },
  727: { h: 1.8, w: 83 },
  728: { h: 0.4, w: 7.5 },
  729: { h: 0.6, w: 17.5 },
  730: { h: 1.8, w: 44 },
  731: { h: 0.3, w: 1.2 },
  732: { h: 0.6, w: 14.8 },
  733: { h: 1.1, w: 26 },
  734: { h: 0.4, w: 6 },
  735: { h: 0.7, w: 14.2 },
  736: { h: 0.4, w: 4.4 },
  737: { h: 0.5, w: 10.5 },
  738: { h: 1.5, w: 45 },
  739: { h: 0.6, w: 7 },
  740: { h: 1.7, w: 180 },
  741: { h: 0.6, w: 3.4 },
  742: { h: 0.1, w: 0.2 },
  743: { h: 0.2, w: 0.5 },
  744: { h: 0.5, w: 9.2 },
  745: { h: 0.8, w: 25 },
  746: { h: 0.2, w: 0.3 },
  747: { h: 0.4, w: 8 },
  748: { h: 0.7, w: 14.5 },
  749: { h: 1, w: 110 },
  750: { h: 2.5, w: 920 },
  751: { h: 0.3, w: 4 },
  752: { h: 1.8, w: 82 },
  753: { h: 0.3, w: 1.5 },
  754: { h: 0.9, w: 18.5 },
  755: { h: 0.2, w: 1.5 },
  756: { h: 1, w: 11.5 },
  757: { h: 0.6, w: 4.8 },
  758: { h: 1.2, w: 22.2 },
  759: { h: 0.5, w: 6.8 },
  760: { h: 2.1, w: 135 },
  761: { h: 0.3, w: 3.2 },
  762: { h: 0.7, w: 8.2 },
  763: { h: 1.2, w: 21.4 },
  764: { h: 0.1, w: 0.3 },
  765: { h: 1.5, w: 76 },
  766: { h: 2, w: 82.8 },
  767: { h: 0.5, w: 12 },
  768: { h: 2, w: 108 },
  769: { h: 0.5, w: 70 },
  770: { h: 1.3, w: 250 },
  771: { h: 0.3, w: 1.2 },
  772: { h: 1.9, w: 120.5 },
  773: { h: 2.3, w: 100.5 },
  774: { h: 0.3, w: 40 },
  775: { h: 0.4, w: 19.9 },
  776: { h: 2, w: 212 },
  777: { h: 0.3, w: 3.3 },
  778: { h: 0.2, w: 0.7 },
  779: { h: 0.9, w: 19 },
  780: { h: 3, w: 185 },
  781: { h: 3.9, w: 210 },
  782: { h: 0.6, w: 29.7 },
  783: { h: 1.2, w: 47 },
  784: { h: 1.6, w: 78.2 },
  785: { h: 1.8, w: 20.5 },
  786: { h: 1.2, w: 18.6 },
  787: { h: 1.9, w: 45.5 },
  788: { h: 1.3, w: 21.2 },
  789: { h: 0.2, w: 0.1 },
  790: { h: 0.1, w: 999.9 },
  791: { h: 3.4, w: 230 },
  792: { h: 4, w: 120 },
  793: { h: 1.2, w: 55.5 },
  794: { h: 2.4, w: 333.6 },
  795: { h: 1.8, w: 25 },
  796: { h: 3.8, w: 100 },
  797: { h: 9.2, w: 999.9 },
  798: { h: 0.3, w: 0.1 },
  799: { h: 5.5, w: 888 },
  800: { h: 2.4, w: 230 },
  801: { h: 1, w: 80.5 },
  802: { h: 0.7, w: 22.2 },
  803: { h: 0.6, w: 1.8 },
  804: { h: 3.6, w: 150 },
  805: { h: 5.5, w: 820 },
  806: { h: 1.8, w: 13 },
  807: { h: 1.5, w: 44.5 },
  808: { h: 0.2, w: 8 },
  809: { h: 2.5, w: 800 },
  810: { h: 0.3, w: 5 },
  811: { h: 0.7, w: 14 },
  812: { h: 2.1, w: 90 },
  813: { h: 0.3, w: 4.5 },
  814: { h: 0.6, w: 9 },
  815: { h: 1.4, w: 33 },
  816: { h: 0.3, w: 4 },
  817: { h: 0.7, w: 11.5 },
  818: { h: 1.9, w: 45.2 },
  819: { h: 0.3, w: 2.5 },
  820: { h: 0.6, w: 6 },
  821: { h: 0.2, w: 1.8 },
  822: { h: 0.8, w: 16 },
  823: { h: 2.2, w: 75 },
  824: { h: 0.4, w: 8 },
  825: { h: 0.4, w: 19.5 },
  826: { h: 0.4, w: 40.8 },
  827: { h: 0.6, w: 8.9 },
  828: { h: 1.2, w: 19.9 },
  829: { h: 0.4, w: 2.2 },
  830: { h: 0.5, w: 2.5 },
  831: { h: 0.6, w: 6 },
  832: { h: 1.3, w: 43 },
  833: { h: 0.3, w: 8.5 },
  834: { h: 1, w: 115.5 },
  835: { h: 0.3, w: 13.5 },
  836: { h: 1, w: 34 },
  837: { h: 0.3, w: 12 },
  838: { h: 1.1, w: 78 },
  839: { h: 2.8, w: 310.5 },
  840: { h: 0.2, w: 0.5 },
  841: { h: 0.3, w: 1 },
  842: { h: 0.4, w: 13 },
  843: { h: 2.2, w: 7.6 },
  844: { h: 3.8, w: 65.5 },
  845: { h: 0.8, w: 18 },
  846: { h: 0.5, w: 1 },
  847: { h: 1.3, w: 30 },
  848: { h: 0.4, w: 11 },
  849: { h: 1.6, w: 40 },
  850: { h: 0.7, w: 1 },
  851: { h: 3, w: 120 },
  852: { h: 0.6, w: 4 },
  853: { h: 1.6, w: 39 },
  854: { h: 0.1, w: 0.2 },
  855: { h: 0.2, w: 0.4 },
  856: { h: 0.4, w: 3.4 },
  857: { h: 0.6, w: 4.8 },
  858: { h: 2.1, w: 5.1 },
  859: { h: 0.4, w: 5.5 },
  860: { h: 0.8, w: 12.5 },
  861: { h: 1.5, w: 61 },
  862: { h: 1.6, w: 46 },
  863: { h: 0.8, w: 28 },
  864: { h: 1, w: 0.4 },
  865: { h: 0.8, w: 117 },
  866: { h: 1.5, w: 58.2 },
  867: { h: 1.6, w: 66.6 },
  868: { h: 0.2, w: 0.3 },
  869: { h: 0.3, w: 0.5 },
  870: { h: 3, w: 62 },
  871: { h: 0.3, w: 1 },
  872: { h: 0.3, w: 3.8 },
  873: { h: 1.3, w: 42 },
  874: { h: 2.5, w: 520 },
  875: { h: 1.4, w: 89 },
  876: { h: 0.9, w: 28 },
  877: { h: 0.3, w: 3 },
  878: { h: 1.2, w: 100 },
  879: { h: 3, w: 650 },
  880: { h: 1.8, w: 190 },
  881: { h: 2.3, w: 150 },
  882: { h: 2.3, w: 215 },
  883: { h: 2, w: 175 },
  884: { h: 1.8, w: 40 },
  885: { h: 0.5, w: 2 },
  886: { h: 1.4, w: 11 },
  887: { h: 3, w: 50 },
  888: { h: 2.8, w: 110 },
  889: { h: 2.9, w: 210 },
  890: { h: 20, w: 950 },
  891: { h: 0.6, w: 12 },
  892: { h: 1.9, w: 105 },
  893: { h: 1.8, w: 70 },
  894: { h: 1.2, w: 145 },
  895: { h: 2.1, w: 200 },
  896: { h: 2.2, w: 800 },
  897: { h: 2, w: 44.5 },
  898: { h: 1.1, w: 7.7 },
  899: { h: 1.8, w: 95.1 },
  900: { h: 1.8, w: 89 },
  901: { h: 2.4, w: 290 },
  902: { h: 3, w: 110 },
  903: { h: 1.3, w: 43 },
  904: { h: 2.5, w: 60.5 },
  905: { h: 1.6, w: 48 },
  906: { h: 0.4, w: 4.1 },
  907: { h: 0.9, w: 12.2 },
  908: { h: 1.5, w: 31.2 },
  909: { h: 0.4, w: 9.8 },
  910: { h: 1, w: 30.7 },
  911: { h: 1.6, w: 326.5 },
  912: { h: 0.5, w: 6.1 },
  913: { h: 1.2, w: 21.5 },
  914: { h: 1.8, w: 61.9 },
  915: { h: 0.5, w: 10.2 },
  916: { h: 1, w: 120 },
  917: { h: 0.3, w: 4 },
  918: { h: 1, w: 16.5 },
  919: { h: 0.2, w: 1 },
  920: { h: 1, w: 17.5 },
  921: { h: 0.3, w: 2.5 },
  922: { h: 0.4, w: 6.5 },
  923: { h: 0.9, w: 41 },
  924: { h: 0.3, w: 1.8 },
  925: { h: 0.3, w: 2.8 },
  926: { h: 0.3, w: 10.9 },
  927: { h: 0.5, w: 14.9 },
  928: { h: 0.3, w: 6.5 },
  929: { h: 0.6, w: 11.9 },
  930: { h: 1.4, w: 48.2 },
  931: { h: 0.6, w: 2.4 },
  932: { h: 0.4, w: 16 },
  933: { h: 0.6, w: 105 },
  934: { h: 2.3, w: 240 },
  935: { h: 0.6, w: 10.5 },
  936: { h: 1.5, w: 85 },
  937: { h: 1.6, w: 62 },
  938: { h: 0.3, w: 0.4 },
  939: { h: 1.2, w: 113 },
  940: { h: 0.4, w: 3.6 },
  941: { h: 1.4, w: 38.6 },
  942: { h: 0.5, w: 16 },
  943: { h: 1.1, w: 61 },
  944: { h: 0.2, w: 0.7 },
  945: { h: 0.7, w: 27.2 },
  946: { h: 0.6, w: 0.6 },
  947: { h: 1.2, w: 6 },
  948: { h: 0.9, w: 33 },
  949: { h: 1.9, w: 58 },
  950: { h: 1.3, w: 79 },
  951: { h: 0.3, w: 3 },
  952: { h: 0.9, w: 15 },
  953: { h: 0.2, w: 1 },
  954: { h: 0.3, w: 3.5 },
  955: { h: 0.2, w: 1.5 },
  956: { h: 1.9, w: 90 },
  957: { h: 0.4, w: 8.9 },
  958: { h: 0.7, w: 59.1 },
  959: { h: 0.7, w: 112.8 },
  960: { h: 1.2, w: 1.8 },
  961: { h: 1.2, w: 5.4 },
  962: { h: 1.5, w: 42.9 },
  963: { h: 1.3, w: 60.2 },
  964: { h: 1.3, w: 60.2 },
  965: { h: 1, w: 35 },
  966: { h: 1.8, w: 120 },
  967: { h: 1.6, w: 63 },
  968: { h: 2.5, w: 310 },
  969: { h: 0.7, w: 8 },
  970: { h: 1.5, w: 45 },
  971: { h: 0.6, w: 35 },
  972: { h: 2, w: 15 },
  973: { h: 1.6, w: 37 },
  974: { h: 1.2, w: 45 },
  975: { h: 4.5, w: 700 },
  976: { h: 2.5, w: 90 },
  977: { h: 12, w: 220 },
  978: { h: 0.3, w: 8 },
  979: { h: 1.2, w: 56 },
  980: { h: 1.8, w: 223 },
  981: { h: 3.2, w: 160 },
  982: { h: 3.6, w: 39.2 },
  983: { h: 2, w: 120 },
  984: { h: 2.2, w: 320 },
  985: { h: 1.2, w: 8 },
  986: { h: 1.2, w: 21 },
  987: { h: 1.4, w: 4 },
  988: { h: 3.2, w: 92 },
  989: { h: 2.3, w: 60 },
  990: { h: 0.9, w: 240 },
  991: { h: 0.6, w: 11 },
  992: { h: 1.8, w: 380.7 },
  993: { h: 1.3, w: 111 },
  994: { h: 1.2, w: 36 },
  995: { h: 1.6, w: 303 },
  996: { h: 0.5, w: 17 },
  997: { h: 0.8, w: 30 },
  998: { h: 2.1, w: 210 },
  999: { h: 0.3, w: 5 },
  1e3: { h: 1.2, w: 30 },
  1001: { h: 1.5, w: 74.2 },
  1002: { h: 1.9, w: 152.2 },
  1003: { h: 2.7, w: 699.7 },
  1004: { h: 0.4, w: 4.9 },
  1005: { h: 2, w: 380 },
  1006: { h: 1.4, w: 35 },
  1007: { h: 2.5, w: 303 },
  1008: { h: 3.5, w: 240 },
  1009: { h: 3.5, w: 280 },
  1010: { h: 1.5, w: 125 },
  1011: { h: 0.4, w: 9.7 },
  1012: { h: 0.1, w: 1.1 },
  1013: { h: 0.2, w: 2.2 },
  1014: { h: 1.8, w: 92.2 },
  1015: { h: 1, w: 12.2 },
  1016: { h: 1.4, w: 30.1 },
  1017: { h: 1.2, w: 39.8 },
  1018: { h: 2, w: 60 },
  1019: { h: 1.8, w: 93 },
  1020: { h: 3.5, w: 590 },
  1021: { h: 5.2, w: 480 },
  1022: { h: 1.5, w: 162.5 },
  1023: { h: 1.6, w: 156 },
  1024: { h: 0.2, w: 6.5 },
  1025: { h: 0.3, w: 0.3 }
};

// src/data/forms.ts
var POKEMON_FORMS = {
  3: [
    { slug: "venusaur-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Venusaur Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10195.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10195.png", types: ["Grass", "Poison"], stats: { hp: 80, attack: 82, defense: 83, spAtk: 100, spDef: 100, speed: 80 }, height: 24, weight: 1e3, ability: "overgrow" }
  ],
  6: [
    { slug: "charizard-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Charizard Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10196.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10196.png", types: ["Fire", "Flying"], stats: { hp: 78, attack: 84, defense: 78, spAtk: 109, spDef: 85, speed: 100 }, height: 28, weight: 1e3, ability: "blaze" }
  ],
  9: [
    { slug: "blastoise-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Blastoise Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10197.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10197.png", types: ["Water"], stats: { hp: 79, attack: 83, defense: 100, spAtk: 85, spDef: 105, speed: 78 }, height: 25, weight: 1e3, ability: "torrent" }
  ],
  12: [
    { slug: "butterfree-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Butterfree Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10198.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10198.png", types: ["Bug", "Flying"], stats: { hp: 60, attack: 45, defense: 50, spAtk: 90, spDef: 80, speed: 70 }, height: 17, weight: 1e3, ability: "compound-eyes" }
  ],
  19: [
    { slug: "rattata-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Rattata Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10091.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10091.png", types: ["Dark", "Normal"], stats: { hp: 30, attack: 56, defense: 35, spAtk: 25, spDef: 35, speed: 72 }, height: 0.3, weight: 3.8, ability: "gluttony" }
  ],
  20: [
    { slug: "raticate-totem-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Raticate Totem Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10093.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10093.png", types: ["Dark", "Normal"], stats: { hp: 75, attack: 71, defense: 70, spAtk: 40, spDef: 80, speed: 77 }, height: 1.4, weight: 105, ability: "gluttony" },
    { slug: "raticate-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Raticate Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10092.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10092.png", types: ["Dark", "Normal"], stats: { hp: 75, attack: 71, defense: 70, spAtk: 40, spDef: 80, speed: 77 }, height: 0.7, weight: 25.5, ability: "gluttony" }
  ],
  25: [
    { slug: "pikachu-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Pikachu Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10199.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10199.png", types: ["Electric"], stats: { hp: 35, attack: 55, defense: 40, spAtk: 50, spDef: 50, speed: 90 }, height: 21, weight: 1e3, ability: "static" }
  ],
  26: [
    { slug: "raichu-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Raichu Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10100.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10100.png", types: ["Electric", "Psychic"], stats: { hp: 60, attack: 85, defense: 50, spAtk: 95, spDef: 85, speed: 110 }, height: 0.7, weight: 21, ability: "surge-surfer" }
  ],
  27: [
    { slug: "sandshrew-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Sandshrew Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10101.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10101.png", types: ["Ice", "Steel"], stats: { hp: 50, attack: 75, defense: 90, spAtk: 10, spDef: 35, speed: 40 }, height: 0.7, weight: 40, ability: "snow-cloak" }
  ],
  28: [
    { slug: "sandslash-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Sandslash Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10102.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10102.png", types: ["Ice", "Steel"], stats: { hp: 75, attack: 100, defense: 120, spAtk: 25, spDef: 65, speed: 65 }, height: 1.2, weight: 55, ability: "snow-cloak" }
  ],
  37: [
    { slug: "vulpix-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Vulpix Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10103.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10103.png", types: ["Ice"], stats: { hp: 38, attack: 41, defense: 40, spAtk: 50, spDef: 65, speed: 65 }, height: 0.6, weight: 9.9, ability: "snow-cloak" }
  ],
  38: [
    { slug: "ninetales-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Ninetales Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10104.png", types: ["Ice", "Fairy"], stats: { hp: 73, attack: 67, defense: 75, spAtk: 81, spDef: 100, speed: 109 }, height: 1.1, weight: 19.9, ability: "snow-cloak" }
  ],
  50: [
    { slug: "diglett-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Diglett Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10105.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10105.png", types: ["Ground", "Steel"], stats: { hp: 10, attack: 55, defense: 30, spAtk: 35, spDef: 45, speed: 90 }, height: 0.2, weight: 1, ability: "sand-veil" }
  ],
  51: [
    { slug: "dugtrio-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Dugtrio Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10106.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10106.png", types: ["Ground", "Steel"], stats: { hp: 35, attack: 100, defense: 60, spAtk: 50, spDef: 70, speed: 110 }, height: 0.7, weight: 66.6, ability: "sand-veil" }
  ],
  52: [
    { slug: "meowth-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Meowth Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10107.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10107.png", types: ["Dark"], stats: { hp: 40, attack: 35, defense: 35, spAtk: 50, spDef: 40, speed: 90 }, height: 0.4, weight: 4.2, ability: "pickup" },
    { slug: "meowth-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Meowth Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10200.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10200.png", types: ["Normal"], stats: { hp: 40, attack: 45, defense: 35, spAtk: 40, spDef: 40, speed: 90 }, height: 33, weight: 1e3, ability: "pickup" },
    { slug: "meowth-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Meowth Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10161.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10161.png", types: ["Steel"], stats: { hp: 50, attack: 65, defense: 55, spAtk: 40, spDef: 40, speed: 40 }, height: 0.4, weight: 7.5, ability: "pickup" }
  ],
  53: [
    { slug: "persian-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Persian Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10108.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10108.png", types: ["Dark"], stats: { hp: 65, attack: 60, defense: 60, spAtk: 75, spDef: 65, speed: 115 }, height: 1.1, weight: 33, ability: "fur-coat" }
  ],
  58: [
    { slug: "growlithe-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Growlithe Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10229.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10229.png", types: ["Fire", "Rock"], stats: { hp: 60, attack: 75, defense: 45, spAtk: 65, spDef: 50, speed: 55 }, height: 0.8, weight: 22.7, ability: "intimidate" }
  ],
  59: [
    { slug: "arcanine-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Arcanine Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10230.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10230.png", types: ["Fire", "Rock"], stats: { hp: 95, attack: 115, defense: 80, spAtk: 95, spDef: 80, speed: 90 }, height: 2, weight: 168, ability: "intimidate" }
  ],
  68: [
    { slug: "machamp-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Machamp Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10201.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10201.png", types: ["Fighting"], stats: { hp: 90, attack: 130, defense: 80, spAtk: 65, spDef: 85, speed: 55 }, height: 25, weight: 1e3, ability: "guts" }
  ],
  74: [
    { slug: "geodude-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Geodude Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10109.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10109.png", types: ["Rock", "Electric"], stats: { hp: 40, attack: 80, defense: 100, spAtk: 30, spDef: 30, speed: 20 }, height: 0.4, weight: 20.3, ability: "magnet-pull" }
  ],
  75: [
    { slug: "graveler-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Graveler Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10110.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10110.png", types: ["Rock", "Electric"], stats: { hp: 55, attack: 95, defense: 115, spAtk: 45, spDef: 45, speed: 35 }, height: 1, weight: 110, ability: "magnet-pull" }
  ],
  76: [
    { slug: "golem-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Golem Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10111.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10111.png", types: ["Rock", "Electric"], stats: { hp: 80, attack: 120, defense: 130, spAtk: 55, spDef: 65, speed: 45 }, height: 1.7, weight: 316, ability: "magnet-pull" }
  ],
  77: [
    { slug: "ponyta-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Ponyta Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10162.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10162.png", types: ["Psychic"], stats: { hp: 50, attack: 85, defense: 55, spAtk: 65, spDef: 65, speed: 90 }, height: 0.8, weight: 24, ability: "run-away" }
  ],
  78: [
    { slug: "rapidash-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Rapidash Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10163.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10163.png", types: ["Psychic", "Fairy"], stats: { hp: 65, attack: 100, defense: 70, spAtk: 80, spDef: 80, speed: 105 }, height: 1.7, weight: 80, ability: "run-away" }
  ],
  79: [
    { slug: "slowpoke-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Slowpoke Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10164.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10164.png", types: ["Psychic"], stats: { hp: 90, attack: 65, defense: 65, spAtk: 40, spDef: 40, speed: 15 }, height: 1.2, weight: 36, ability: "gluttony" }
  ],
  80: [
    { slug: "slowbro-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Slowbro Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10165.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10165.png", types: ["Poison", "Psychic"], stats: { hp: 95, attack: 100, defense: 95, spAtk: 100, spDef: 70, speed: 30 }, height: 1.6, weight: 70.5, ability: "quick-draw" }
  ],
  83: [
    { slug: "farfetchd-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Farfetchd Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10166.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10166.png", types: ["Fighting"], stats: { hp: 52, attack: 95, defense: 55, spAtk: 58, spDef: 62, speed: 55 }, height: 0.8, weight: 42, ability: "steadfast" }
  ],
  88: [
    { slug: "grimer-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Grimer Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10112.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10112.png", types: ["Poison", "Dark"], stats: { hp: 80, attack: 80, defense: 50, spAtk: 40, spDef: 50, speed: 25 }, height: 0.7, weight: 42, ability: "poison-touch" }
  ],
  89: [
    { slug: "muk-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Muk Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10113.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10113.png", types: ["Poison", "Dark"], stats: { hp: 105, attack: 105, defense: 75, spAtk: 65, spDef: 100, speed: 50 }, height: 1, weight: 52, ability: "poison-touch" }
  ],
  94: [
    { slug: "gengar-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Gengar Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10202.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10202.png", types: ["Ghost", "Poison"], stats: { hp: 60, attack: 65, defense: 60, spAtk: 130, spDef: 75, speed: 110 }, height: 20, weight: 1e3, ability: "cursed-body" }
  ],
  99: [
    { slug: "kingler-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Kingler Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10203.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10203.png", types: ["Water"], stats: { hp: 55, attack: 130, defense: 115, spAtk: 50, spDef: 50, speed: 75 }, height: 19, weight: 1e3, ability: "hyper-cutter" }
  ],
  100: [
    { slug: "voltorb-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Voltorb Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10231.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10231.png", types: ["Electric", "Grass"], stats: { hp: 40, attack: 30, defense: 50, spAtk: 55, spDef: 55, speed: 100 }, height: 0.5, weight: 13, ability: "soundproof" }
  ],
  101: [
    { slug: "electrode-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Electrode Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10232.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10232.png", types: ["Electric", "Grass"], stats: { hp: 60, attack: 50, defense: 70, spAtk: 80, spDef: 80, speed: 150 }, height: 1.2, weight: 71, ability: "soundproof" }
  ],
  103: [
    { slug: "exeggutor-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Exeggutor Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10114.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10114.png", types: ["Grass", "Dragon"], stats: { hp: 95, attack: 105, defense: 85, spAtk: 125, spDef: 75, speed: 45 }, height: 10.9, weight: 415.6, ability: "frisk" }
  ],
  105: [
    { slug: "marowak-alola", formType: "alolan", formLabelZh: "\u963F\u7F57\u62C9\u5F62\u6001", nameEn: "Marowak Alola", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10115.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10115.png", types: ["Fire", "Ghost"], stats: { hp: 60, attack: 80, defense: 110, spAtk: 50, spDef: 80, speed: 45 }, height: 1, weight: 34, ability: "cursed-body" },
    { slug: "marowak-totem", formType: "form", formLabelZh: "Totem", nameEn: "Marowak Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10149.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10149.png", types: ["Fire", "Ghost"], stats: { hp: 60, attack: 80, defense: 110, spAtk: 50, spDef: 80, speed: 45 }, height: 1.7, weight: 98, ability: "cursed-body" }
  ],
  110: [
    { slug: "weezing-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Weezing Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10167.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10167.png", types: ["Poison", "Fairy"], stats: { hp: 65, attack: 90, defense: 120, spAtk: 85, spDef: 70, speed: 60 }, height: 3, weight: 16, ability: "levitate" }
  ],
  122: [
    { slug: "mr-mime-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Mr Mime Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10168.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10168.png", types: ["Ice", "Psychic"], stats: { hp: 50, attack: 65, defense: 65, spAtk: 90, spDef: 90, speed: 100 }, height: 1.4, weight: 56.8, ability: "vital-spirit" }
  ],
  128: [
    { slug: "tauros-paldea-combat-breed", formType: "paldean", formLabelZh: "\u5E15\u5E95\u4E9A\u5F62\u6001", nameEn: "Tauros Paldea Combat Breed", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10250.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10250.png", types: ["Fighting"], stats: { hp: 75, attack: 110, defense: 105, spAtk: 30, spDef: 70, speed: 100 }, height: 1.4, weight: 115, ability: "intimidate" },
    { slug: "tauros-paldea-blaze-breed", formType: "paldean", formLabelZh: "\u5E15\u5E95\u4E9A\u5F62\u6001", nameEn: "Tauros Paldea Blaze Breed", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10251.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10251.png", types: ["Fighting", "Fire"], stats: { hp: 75, attack: 110, defense: 105, spAtk: 30, spDef: 70, speed: 100 }, height: 1.4, weight: 85, ability: "intimidate" },
    { slug: "tauros-paldea-aqua-breed", formType: "paldean", formLabelZh: "\u5E15\u5E95\u4E9A\u5F62\u6001", nameEn: "Tauros Paldea Aqua Breed", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10252.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10252.png", types: ["Fighting", "Water"], stats: { hp: 75, attack: 110, defense: 105, spAtk: 30, spDef: 70, speed: 100 }, height: 1.4, weight: 110, ability: "intimidate" }
  ],
  131: [
    { slug: "lapras-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Lapras Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10204.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10204.png", types: ["Water", "Ice"], stats: { hp: 130, attack: 85, defense: 80, spAtk: 85, spDef: 95, speed: 60 }, height: 24, weight: 1e3, ability: "water-absorb" }
  ],
  133: [
    { slug: "eevee-starter", formType: "form", formLabelZh: "Starter", nameEn: "Eevee Starter", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10159.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/133.png", types: ["Normal"], stats: { hp: 65, attack: 75, defense: 70, spAtk: 65, spDef: 85, speed: 75 }, height: 0.3, weight: 6.5, ability: "run-away" },
    { slug: "eevee-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Eevee Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10205.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10205.png", types: ["Normal"], stats: { hp: 55, attack: 55, defense: 50, spAtk: 45, spDef: 65, speed: 55 }, height: 18, weight: 1e3, ability: "run-away" }
  ],
  143: [
    { slug: "snorlax-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Snorlax Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10206.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10206.png", types: ["Normal"], stats: { hp: 160, attack: 110, defense: 65, spAtk: 65, spDef: 110, speed: 30 }, height: 35, weight: 1e3, ability: "immunity" }
  ],
  144: [
    { slug: "articuno-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Articuno Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10169.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10169.png", types: ["Psychic", "Flying"], stats: { hp: 90, attack: 85, defense: 85, spAtk: 125, spDef: 100, speed: 95 }, height: 1.7, weight: 50.9, ability: "competitive" }
  ],
  145: [
    { slug: "zapdos-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Zapdos Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10170.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10170.png", types: ["Fighting", "Flying"], stats: { hp: 90, attack: 125, defense: 90, spAtk: 85, spDef: 90, speed: 100 }, height: 1.6, weight: 58.2, ability: "defiant" }
  ],
  146: [
    { slug: "moltres-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Moltres Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10171.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10171.png", types: ["Dark", "Flying"], stats: { hp: 90, attack: 85, defense: 90, spAtk: 100, spDef: 125, speed: 90 }, height: 2, weight: 66, ability: "berserk" }
  ],
  157: [
    { slug: "typhlosion-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Typhlosion Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10233.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10233.png", types: ["Fire", "Ghost"], stats: { hp: 73, attack: 84, defense: 78, spAtk: 119, spDef: 85, speed: 95 }, height: 1.6, weight: 69.8, ability: "blaze" }
  ],
  194: [
    { slug: "wooper-paldea", formType: "paldean", formLabelZh: "\u5E15\u5E95\u4E9A\u5F62\u6001", nameEn: "Wooper Paldea", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10253.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10253.png", types: ["Poison", "Ground"], stats: { hp: 55, attack: 45, defense: 45, spAtk: 25, spDef: 25, speed: 15 }, height: 0.4, weight: 11, ability: "poison-point" }
  ],
  199: [
    { slug: "slowking-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Slowking Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10172.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10172.png", types: ["Poison", "Psychic"], stats: { hp: 95, attack: 65, defense: 80, spAtk: 110, spDef: 110, speed: 30 }, height: 1.8, weight: 79.5, ability: "curious-medicine" }
  ],
  211: [
    { slug: "qwilfish-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Qwilfish Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10234.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10234.png", types: ["Dark", "Poison"], stats: { hp: 65, attack: 95, defense: 85, spAtk: 55, spDef: 55, speed: 85 }, height: 0.5, weight: 3.9, ability: "poison-point" }
  ],
  215: [
    { slug: "sneasel-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Sneasel Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10235.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10235.png", types: ["Fighting", "Poison"], stats: { hp: 55, attack: 95, defense: 55, spAtk: 35, spDef: 75, speed: 115 }, height: 0.9, weight: 27, ability: "inner-focus" }
  ],
  222: [
    { slug: "corsola-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Corsola Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10173.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10173.png", types: ["Ghost"], stats: { hp: 60, attack: 55, defense: 100, spAtk: 65, spDef: 100, speed: 30 }, height: 0.6, weight: 0.5, ability: "weak-armor" }
  ],
  263: [
    { slug: "zigzagoon-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Zigzagoon Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10174.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10174.png", types: ["Dark", "Normal"], stats: { hp: 38, attack: 30, defense: 41, spAtk: 30, spDef: 41, speed: 60 }, height: 0.4, weight: 17.5, ability: "pickup" }
  ],
  264: [
    { slug: "linoone-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Linoone Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10175.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10175.png", types: ["Dark", "Normal"], stats: { hp: 78, attack: 70, defense: 61, spAtk: 50, spDef: 61, speed: 100 }, height: 0.5, weight: 32.5, ability: "pickup" }
  ],
  351: [
    { slug: "castform-rainy", formType: "form", formLabelZh: "Rainy", nameEn: "Castform Rainy", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10014.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10014.png", types: ["Water"], stats: { hp: 70, attack: 70, defense: 70, spAtk: 70, spDef: 70, speed: 70 }, height: 0.3, weight: 0.8, ability: "forecast" },
    { slug: "castform-snowy", formType: "form", formLabelZh: "Snowy", nameEn: "Castform Snowy", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10015.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10015.png", types: ["Ice"], stats: { hp: 70, attack: 70, defense: 70, spAtk: 70, spDef: 70, speed: 70 }, height: 0.3, weight: 0.8, ability: "forecast" },
    { slug: "castform-sunny", formType: "form", formLabelZh: "Sunny", nameEn: "Castform Sunny", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10013.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10013.png", types: ["Fire"], stats: { hp: 70, attack: 70, defense: 70, spAtk: 70, spDef: 70, speed: 70 }, height: 0.3, weight: 0.8, ability: "forecast" }
  ],
  382: [
    { slug: "kyogre-primal", formType: "form", formLabelZh: "Primal", nameEn: "Kyogre Primal", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10077.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10077.png", types: ["Water"], stats: { hp: 100, attack: 150, defense: 90, spAtk: 180, spDef: 160, speed: 90 }, height: 9.8, weight: 430, ability: "primordial-sea" }
  ],
  383: [
    { slug: "groudon-primal", formType: "form", formLabelZh: "Primal", nameEn: "Groudon Primal", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10078.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10078.png", types: ["Ground", "Fire"], stats: { hp: 100, attack: 180, defense: 160, spAtk: 150, spDef: 90, speed: 90 }, height: 5, weight: 999.7, ability: "desolate-land" }
  ],
  386: [
    { slug: "deoxys-attack", formType: "form", formLabelZh: "Attack", nameEn: "Deoxys Attack", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10001.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10001.png", types: ["Psychic"], stats: { hp: 50, attack: 180, defense: 20, spAtk: 180, spDef: 20, speed: 150 }, height: 1.7, weight: 60.8, ability: "pressure" },
    { slug: "deoxys-defense", formType: "form", formLabelZh: "Defense", nameEn: "Deoxys Defense", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10002.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10002.png", types: ["Psychic"], stats: { hp: 50, attack: 70, defense: 160, spAtk: 70, spDef: 160, speed: 90 }, height: 1.7, weight: 60.8, ability: "pressure" },
    { slug: "deoxys-speed", formType: "form", formLabelZh: "Speed", nameEn: "Deoxys Speed", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10003.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10003.png", types: ["Psychic"], stats: { hp: 50, attack: 95, defense: 90, spAtk: 95, spDef: 90, speed: 180 }, height: 1.7, weight: 60.8, ability: "pressure" }
  ],
  413: [
    { slug: "wormadam-sandy", formType: "form", formLabelZh: "Sandy", nameEn: "Wormadam Sandy", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10004.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10004.png", types: ["Bug", "Ground"], stats: { hp: 60, attack: 79, defense: 105, spAtk: 59, spDef: 85, speed: 36 }, height: 0.5, weight: 6.5, ability: "anticipation" },
    { slug: "wormadam-trash", formType: "form", formLabelZh: "Trash", nameEn: "Wormadam Trash", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10005.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10005.png", types: ["Bug", "Steel"], stats: { hp: 60, attack: 69, defense: 95, spAtk: 69, spDef: 95, speed: 36 }, height: 0.5, weight: 6.5, ability: "anticipation" }
  ],
  479: [
    { slug: "rotom-wash", formType: "form", formLabelZh: "Wash", nameEn: "Rotom Wash", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10009.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10009.png", types: ["Electric", "Water"], stats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 }, height: 0.3, weight: 0.3, ability: "levitate" },
    { slug: "rotom-fan", formType: "form", formLabelZh: "Fan", nameEn: "Rotom Fan", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10011.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10011.png", types: ["Electric", "Flying"], stats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 }, height: 0.3, weight: 0.3, ability: "levitate" },
    { slug: "rotom-heat", formType: "form", formLabelZh: "Heat", nameEn: "Rotom Heat", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10008.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10008.png", types: ["Electric", "Fire"], stats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 }, height: 0.3, weight: 0.3, ability: "levitate" },
    { slug: "rotom-mow", formType: "form", formLabelZh: "Mow", nameEn: "Rotom Mow", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10012.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10012.png", types: ["Electric", "Grass"], stats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 }, height: 0.3, weight: 0.3, ability: "levitate" },
    { slug: "rotom-frost", formType: "form", formLabelZh: "Frost", nameEn: "Rotom Frost", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10010.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10010.png", types: ["Electric", "Ice"], stats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 }, height: 0.3, weight: 0.3, ability: "levitate" }
  ],
  483: [
    { slug: "dialga-origin", formType: "form", formLabelZh: "Origin", nameEn: "Dialga Origin", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10245.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10245.png", types: ["Steel", "Dragon"], stats: { hp: 100, attack: 100, defense: 120, spAtk: 150, spDef: 120, speed: 90 }, height: 7, weight: 848.7, ability: "pressure" }
  ],
  484: [
    { slug: "palkia-origin", formType: "form", formLabelZh: "Origin", nameEn: "Palkia Origin", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10246.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10246.png", types: ["Water", "Dragon"], stats: { hp: 90, attack: 100, defense: 100, spAtk: 150, spDef: 120, speed: 120 }, height: 6.3, weight: 659, ability: "pressure" }
  ],
  487: [
    { slug: "giratina-origin", formType: "form", formLabelZh: "Origin", nameEn: "Giratina Origin", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10007.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10007.png", types: ["Ghost", "Dragon"], stats: { hp: 150, attack: 120, defense: 100, spAtk: 120, spDef: 100, speed: 90 }, height: 6.9, weight: 650, ability: "levitate" }
  ],
  492: [
    { slug: "shaymin-sky", formType: "form", formLabelZh: "Sky", nameEn: "Shaymin Sky", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10006.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10006.png", types: ["Grass", "Flying"], stats: { hp: 100, attack: 103, defense: 75, spAtk: 120, spDef: 75, speed: 127 }, height: 0.4, weight: 5.2, ability: "serene-grace" }
  ],
  503: [
    { slug: "samurott-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Samurott Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10236.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10236.png", types: ["Water", "Dark"], stats: { hp: 90, attack: 108, defense: 80, spAtk: 100, spDef: 65, speed: 85 }, height: 1.5, weight: 58.2, ability: "torrent" }
  ],
  549: [
    { slug: "lilligant-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Lilligant Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10237.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10237.png", types: ["Grass", "Fighting"], stats: { hp: 70, attack: 105, defense: 75, spAtk: 50, spDef: 75, speed: 105 }, height: 1.2, weight: 19.2, ability: "chlorophyll" }
  ],
  550: [
    { slug: "basculin-white-striped", formType: "form", formLabelZh: "White Striped", nameEn: "Basculin White Striped", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10247.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10247.png", types: ["Water"], stats: { hp: 70, attack: 92, defense: 65, spAtk: 80, spDef: 55, speed: 98 }, height: 1, weight: 18, ability: "rattled" },
    { slug: "basculin-blue-striped", formType: "form", formLabelZh: "Blue Striped", nameEn: "Basculin Blue Striped", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10016.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10016.png", types: ["Water"], stats: { hp: 70, attack: 92, defense: 65, spAtk: 80, spDef: 55, speed: 98 }, height: 1, weight: 18, ability: "rock-head" }
  ],
  554: [
    { slug: "darumaka-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Darumaka Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10176.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10176.png", types: ["Ice"], stats: { hp: 70, attack: 90, defense: 45, spAtk: 15, spDef: 45, speed: 50 }, height: 0.7, weight: 40, ability: "hustle" }
  ],
  555: [
    { slug: "darmanitan-galar-standard", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Darmanitan Galar Standard", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10177.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10177.png", types: ["Ice"], stats: { hp: 105, attack: 140, defense: 55, spAtk: 30, spDef: 55, speed: 95 }, height: 1.7, weight: 120, ability: "gorilla-tactics" },
    { slug: "darmanitan-galar-zen", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Darmanitan Galar Zen", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10178.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10178.png", types: ["Ice", "Fire"], stats: { hp: 105, attack: 160, defense: 55, spAtk: 30, spDef: 55, speed: 135 }, height: 1.7, weight: 120, ability: "gorilla-tactics" },
    { slug: "darmanitan-zen", formType: "form", formLabelZh: "Zen", nameEn: "Darmanitan Zen", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10017.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10017.png", types: ["Fire", "Psychic"], stats: { hp: 105, attack: 30, defense: 105, spAtk: 140, spDef: 105, speed: 55 }, height: 1.3, weight: 92.9, ability: "sheer-force" }
  ],
  562: [
    { slug: "yamask-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Yamask Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10179.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10179.png", types: ["Ground", "Ghost"], stats: { hp: 38, attack: 55, defense: 85, spAtk: 30, spDef: 65, speed: 30 }, height: 0.5, weight: 1.5, ability: "wandering-spirit" }
  ],
  569: [
    { slug: "garbodor-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Garbodor Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10207.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10207.png", types: ["Poison"], stats: { hp: 80, attack: 95, defense: 82, spAtk: 60, spDef: 82, speed: 75 }, height: 21, weight: 1e3, ability: "stench" }
  ],
  570: [
    { slug: "zorua-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Zorua Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10238.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10238.png", types: ["Normal", "Ghost"], stats: { hp: 35, attack: 60, defense: 40, spAtk: 85, spDef: 40, speed: 70 }, height: 0.7, weight: 12.5, ability: "illusion" }
  ],
  571: [
    { slug: "zoroark-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Zoroark Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10239.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10239.png", types: ["Normal", "Ghost"], stats: { hp: 55, attack: 100, defense: 60, spAtk: 125, spDef: 60, speed: 110 }, height: 1.6, weight: 73, ability: "illusion" }
  ],
  618: [
    { slug: "stunfisk-galar", formType: "galarian", formLabelZh: "\u4F3D\u52D2\u5C14\u5F62\u6001", nameEn: "Stunfisk Galar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10180.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10180.png", types: ["Ground", "Steel"], stats: { hp: 109, attack: 81, defense: 99, spAtk: 66, spDef: 84, speed: 32 }, height: 0.7, weight: 20.5, ability: "mimicry" }
  ],
  628: [
    { slug: "braviary-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Braviary Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10240.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10240.png", types: ["Psychic", "Flying"], stats: { hp: 110, attack: 83, defense: 70, spAtk: 112, spDef: 70, speed: 65 }, height: 1.7, weight: 43.4, ability: "keen-eye" }
  ],
  641: [
    { slug: "tornadus-therian", formType: "form", formLabelZh: "Therian", nameEn: "Tornadus Therian", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10019.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10019.png", types: ["Flying"], stats: { hp: 79, attack: 100, defense: 80, spAtk: 110, spDef: 90, speed: 121 }, height: 1.4, weight: 63, ability: "regenerator" }
  ],
  642: [
    { slug: "thundurus-therian", formType: "form", formLabelZh: "Therian", nameEn: "Thundurus Therian", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10020.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10020.png", types: ["Electric", "Flying"], stats: { hp: 79, attack: 105, defense: 70, spAtk: 145, spDef: 80, speed: 101 }, height: 3, weight: 61, ability: "volt-absorb" }
  ],
  645: [
    { slug: "landorus-therian", formType: "form", formLabelZh: "Therian", nameEn: "Landorus Therian", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10021.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10021.png", types: ["Ground", "Flying"], stats: { hp: 89, attack: 145, defense: 90, spAtk: 105, spDef: 80, speed: 91 }, height: 1.3, weight: 68, ability: "intimidate" }
  ],
  646: [
    { slug: "kyurem-black", formType: "form", formLabelZh: "Black", nameEn: "Kyurem Black", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10022.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10022.png", types: ["Dragon", "Ice"], stats: { hp: 125, attack: 170, defense: 100, spAtk: 120, spDef: 90, speed: 95 }, height: 3.3, weight: 325, ability: "teravolt" },
    { slug: "kyurem-white", formType: "form", formLabelZh: "White", nameEn: "Kyurem White", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10023.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10023.png", types: ["Dragon", "Ice"], stats: { hp: 125, attack: 120, defense: 90, spAtk: 170, spDef: 100, speed: 95 }, height: 3.6, weight: 325, ability: "turboblaze" }
  ],
  647: [
    { slug: "keldeo-resolute", formType: "form", formLabelZh: "Resolute", nameEn: "Keldeo Resolute", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10024.png", types: ["Water", "Fighting"], stats: { hp: 91, attack: 72, defense: 90, spAtk: 129, spDef: 90, speed: 108 }, height: 1.4, weight: 48.5, ability: "justified" }
  ],
  648: [
    { slug: "meloetta-pirouette", formType: "form", formLabelZh: "Pirouette", nameEn: "Meloetta Pirouette", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10018.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10018.png", types: ["Normal", "Fighting"], stats: { hp: 100, attack: 128, defense: 90, spAtk: 77, spDef: 77, speed: 128 }, height: 0.6, weight: 6.5, ability: "serene-grace" }
  ],
  658: [
    { slug: "greninja-battle-bond", formType: "form", formLabelZh: "Battle Bond", nameEn: "Greninja Battle Bond", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10116.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10116.png", types: ["Water", "Dark"], stats: { hp: 72, attack: 95, defense: 67, spAtk: 103, spDef: 71, speed: 122 }, height: 1.5, weight: 40, ability: "battle-bond" },
    { slug: "greninja-ash", formType: "form", formLabelZh: "Ash", nameEn: "Greninja Ash", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10117.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10117.png", types: ["Water", "Dark"], stats: { hp: 72, attack: 145, defense: 67, spAtk: 153, spDef: 71, speed: 132 }, height: 1.5, weight: 40, ability: "battle-bond" }
  ],
  670: [
    { slug: "floette-eternal", formType: "form", formLabelZh: "Eternal", nameEn: "Floette Eternal", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10061.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10061.png", types: ["Fairy"], stats: { hp: 74, attack: 65, defense: 67, spAtk: 125, spDef: 128, speed: 92 }, height: 0.2, weight: 0.9, ability: "flower-veil" }
  ],
  678: [
    { slug: "meowstic-female", formType: "form", formLabelZh: "Female", nameEn: "Meowstic Female", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10025.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10025.png", types: ["Psychic"], stats: { hp: 74, attack: 48, defense: 76, spAtk: 83, spDef: 81, speed: 104 }, height: 0.6, weight: 8.5, ability: "keen-eye" }
  ],
  681: [
    { slug: "aegislash-blade", formType: "form", formLabelZh: "Blade", nameEn: "Aegislash Blade", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10026.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10026.png", types: ["Steel", "Ghost"], stats: { hp: 60, attack: 140, defense: 50, spAtk: 140, spDef: 50, speed: 60 }, height: 1.7, weight: 53, ability: "stance-change" }
  ],
  705: [
    { slug: "sliggoo-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Sliggoo Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10241.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10241.png", types: ["Steel", "Dragon"], stats: { hp: 58, attack: 75, defense: 83, spAtk: 83, spDef: 113, speed: 40 }, height: 0.7, weight: 68.5, ability: "sap-sipper" }
  ],
  706: [
    { slug: "goodra-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Goodra Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10242.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10242.png", types: ["Steel", "Dragon"], stats: { hp: 80, attack: 100, defense: 100, spAtk: 110, spDef: 150, speed: 60 }, height: 1.7, weight: 334.1, ability: "sap-sipper" }
  ],
  710: [
    { slug: "pumpkaboo-large", formType: "form", formLabelZh: "Large", nameEn: "Pumpkaboo Large", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10028.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10028.png", types: ["Ghost", "Grass"], stats: { hp: 54, attack: 66, defense: 70, spAtk: 44, spDef: 55, speed: 46 }, height: 0.5, weight: 7.5, ability: "pickup" },
    { slug: "pumpkaboo-super", formType: "form", formLabelZh: "Super", nameEn: "Pumpkaboo Super", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10029.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10029.png", types: ["Ghost", "Grass"], stats: { hp: 59, attack: 66, defense: 70, spAtk: 44, spDef: 55, speed: 41 }, height: 0.8, weight: 15, ability: "pickup" },
    { slug: "pumpkaboo-small", formType: "form", formLabelZh: "Small", nameEn: "Pumpkaboo Small", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10027.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10027.png", types: ["Ghost", "Grass"], stats: { hp: 44, attack: 66, defense: 70, spAtk: 44, spDef: 55, speed: 56 }, height: 0.3, weight: 3.5, ability: "pickup" }
  ],
  711: [
    { slug: "gourgeist-large", formType: "form", formLabelZh: "Large", nameEn: "Gourgeist Large", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10031.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10031.png", types: ["Ghost", "Grass"], stats: { hp: 75, attack: 95, defense: 122, spAtk: 58, spDef: 75, speed: 69 }, height: 1.1, weight: 14, ability: "pickup" },
    { slug: "gourgeist-super", formType: "form", formLabelZh: "Super", nameEn: "Gourgeist Super", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10032.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10032.png", types: ["Ghost", "Grass"], stats: { hp: 85, attack: 100, defense: 122, spAtk: 58, spDef: 75, speed: 54 }, height: 1.7, weight: 39, ability: "pickup" },
    { slug: "gourgeist-small", formType: "form", formLabelZh: "Small", nameEn: "Gourgeist Small", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10030.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10030.png", types: ["Ghost", "Grass"], stats: { hp: 55, attack: 85, defense: 122, spAtk: 58, spDef: 75, speed: 99 }, height: 0.7, weight: 9.5, ability: "pickup" }
  ],
  713: [
    { slug: "avalugg-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Avalugg Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10243.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10243.png", types: ["Ice", "Rock"], stats: { hp: 95, attack: 127, defense: 184, spAtk: 34, spDef: 36, speed: 38 }, height: 1.4, weight: 262.4, ability: "strong-jaw" }
  ],
  718: [
    { slug: "zygarde-10-power-construct", formType: "form", formLabelZh: "10 Power Construct", nameEn: "Zygarde 10 Power Construct", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10118.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10118.png", types: ["Dragon", "Ground"], stats: { hp: 54, attack: 100, defense: 71, spAtk: 61, spDef: 85, speed: 115 }, height: 1.2, weight: 33.5, ability: "power-construct" },
    { slug: "zygarde-50-power-construct", formType: "form", formLabelZh: "50 Power Construct", nameEn: "Zygarde 50 Power Construct", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10119.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10119.png", types: ["Dragon", "Ground"], stats: { hp: 108, attack: 100, defense: 121, spAtk: 81, spDef: 95, speed: 95 }, height: 5, weight: 305, ability: "power-construct" },
    { slug: "zygarde-complete", formType: "form", formLabelZh: "Complete", nameEn: "Zygarde Complete", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10120.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10120.png", types: ["Dragon", "Ground"], stats: { hp: 216, attack: 100, defense: 121, spAtk: 91, spDef: 95, speed: 85 }, height: 4.5, weight: 610, ability: "power-construct" },
    { slug: "zygarde-10", formType: "form", formLabelZh: "10", nameEn: "Zygarde 10", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10181.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10181.png", types: ["Dragon", "Ground"], stats: { hp: 54, attack: 100, defense: 71, spAtk: 61, spDef: 85, speed: 115 }, height: 1.2, weight: 33.5, ability: "aura-break" }
  ],
  720: [
    { slug: "hoopa-unbound", formType: "form", formLabelZh: "Unbound", nameEn: "Hoopa Unbound", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10086.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10086.png", types: ["Psychic", "Dark"], stats: { hp: 80, attack: 160, defense: 60, spAtk: 170, spDef: 130, speed: 80 }, height: 6.5, weight: 490, ability: "magician" }
  ],
  724: [
    { slug: "decidueye-hisui", formType: "hisuian", formLabelZh: "\u6D17\u7FE0\u5F62\u6001", nameEn: "Decidueye Hisui", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10244.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10244.png", types: ["Grass", "Fighting"], stats: { hp: 88, attack: 112, defense: 80, spAtk: 95, spDef: 95, speed: 60 }, height: 1.6, weight: 37, ability: "overgrow" }
  ],
  735: [
    { slug: "gumshoos-totem", formType: "form", formLabelZh: "Totem", nameEn: "Gumshoos Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10121.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10121.png", types: ["Normal"], stats: { hp: 88, attack: 110, defense: 60, spAtk: 55, spDef: 60, speed: 45 }, height: 1.4, weight: 60, ability: "stakeout" }
  ],
  738: [
    { slug: "vikavolt-totem", formType: "form", formLabelZh: "Totem", nameEn: "Vikavolt Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10122.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10122.png", types: ["Bug", "Electric"], stats: { hp: 77, attack: 70, defense: 90, spAtk: 145, spDef: 75, speed: 43 }, height: 2.6, weight: 147.5, ability: "levitate" }
  ],
  741: [
    { slug: "oricorio-pom-pom", formType: "form", formLabelZh: "Pom Pom", nameEn: "Oricorio Pom Pom", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10123.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10123.png", types: ["Electric", "Flying"], stats: { hp: 75, attack: 70, defense: 70, spAtk: 98, spDef: 70, speed: 93 }, height: 0.6, weight: 3.4, ability: "dancer" },
    { slug: "oricorio-sensu", formType: "form", formLabelZh: "Sensu", nameEn: "Oricorio Sensu", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10125.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10125.png", types: ["Ghost", "Flying"], stats: { hp: 75, attack: 70, defense: 70, spAtk: 98, spDef: 70, speed: 93 }, height: 0.6, weight: 3.4, ability: "dancer" },
    { slug: "oricorio-pau", formType: "form", formLabelZh: "Pau", nameEn: "Oricorio Pau", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10124.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10124.png", types: ["Psychic", "Flying"], stats: { hp: 75, attack: 70, defense: 70, spAtk: 98, spDef: 70, speed: 93 }, height: 0.6, weight: 3.4, ability: "dancer" }
  ],
  743: [
    { slug: "ribombee-totem", formType: "form", formLabelZh: "Totem", nameEn: "Ribombee Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10150.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10150.png", types: ["Bug", "Fairy"], stats: { hp: 60, attack: 55, defense: 60, spAtk: 95, spDef: 70, speed: 124 }, height: 0.4, weight: 2, ability: "honey-gather" }
  ],
  744: [
    { slug: "rockruff-own-tempo", formType: "form", formLabelZh: "Own Tempo", nameEn: "Rockruff Own Tempo", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10151.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10151.png", types: ["Rock"], stats: { hp: 45, attack: 65, defense: 40, spAtk: 30, spDef: 40, speed: 60 }, height: 0.5, weight: 9.2, ability: "own-tempo" }
  ],
  745: [
    { slug: "lycanroc-dusk", formType: "form", formLabelZh: "Dusk", nameEn: "Lycanroc Dusk", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10152.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10152.png", types: ["Rock"], stats: { hp: 75, attack: 117, defense: 65, spAtk: 55, spDef: 65, speed: 110 }, height: 0.8, weight: 25, ability: "tough-claws" },
    { slug: "lycanroc-midnight", formType: "form", formLabelZh: "Midnight", nameEn: "Lycanroc Midnight", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10126.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10126.png", types: ["Rock"], stats: { hp: 85, attack: 115, defense: 75, spAtk: 55, spDef: 75, speed: 82 }, height: 1.1, weight: 25, ability: "keen-eye" }
  ],
  746: [
    { slug: "wishiwashi-school", formType: "form", formLabelZh: "School", nameEn: "Wishiwashi School", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10127.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10127.png", types: ["Water"], stats: { hp: 45, attack: 140, defense: 130, spAtk: 140, spDef: 135, speed: 30 }, height: 8.2, weight: 78.6, ability: "schooling" }
  ],
  752: [
    { slug: "araquanid-totem", formType: "form", formLabelZh: "Totem", nameEn: "Araquanid Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10153.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10153.png", types: ["Water", "Bug"], stats: { hp: 68, attack: 70, defense: 92, spAtk: 50, spDef: 132, speed: 42 }, height: 3.1, weight: 217.5, ability: "water-bubble" }
  ],
  754: [
    { slug: "lurantis-totem", formType: "form", formLabelZh: "Totem", nameEn: "Lurantis Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10128.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10128.png", types: ["Grass"], stats: { hp: 70, attack: 105, defense: 90, spAtk: 80, spDef: 90, speed: 45 }, height: 1.5, weight: 58, ability: "leaf-guard" }
  ],
  758: [
    { slug: "salazzle-totem", formType: "form", formLabelZh: "Totem", nameEn: "Salazzle Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10129.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10129.png", types: ["Poison", "Fire"], stats: { hp: 68, attack: 64, defense: 60, spAtk: 111, spDef: 60, speed: 117 }, height: 2.1, weight: 81, ability: "corrosion" }
  ],
  774: [
    { slug: "minior-orange-meteor", formType: "form", formLabelZh: "Orange Meteor", nameEn: "Minior Orange Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10130.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10130.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-blue-meteor", formType: "form", formLabelZh: "Blue Meteor", nameEn: "Minior Blue Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10133.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10133.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-green-meteor", formType: "form", formLabelZh: "Green Meteor", nameEn: "Minior Green Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10132.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10132.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-red", formType: "form", formLabelZh: "Red", nameEn: "Minior Red", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10136.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10136.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-violet-meteor", formType: "form", formLabelZh: "Violet Meteor", nameEn: "Minior Violet Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10135.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10135.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-orange", formType: "form", formLabelZh: "Orange", nameEn: "Minior Orange", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10137.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10137.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-yellow", formType: "form", formLabelZh: "Yellow", nameEn: "Minior Yellow", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10138.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10138.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-yellow-meteor", formType: "form", formLabelZh: "Yellow Meteor", nameEn: "Minior Yellow Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10131.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10131.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-indigo", formType: "form", formLabelZh: "Indigo", nameEn: "Minior Indigo", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10141.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10141.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-blue", formType: "form", formLabelZh: "Blue", nameEn: "Minior Blue", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10140.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10140.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-indigo-meteor", formType: "form", formLabelZh: "Indigo Meteor", nameEn: "Minior Indigo Meteor", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10134.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10134.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 60, defense: 100, spAtk: 60, spDef: 100, speed: 60 }, height: 0.3, weight: 40, ability: "shields-down" },
    { slug: "minior-violet", formType: "form", formLabelZh: "Violet", nameEn: "Minior Violet", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10142.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10142.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" },
    { slug: "minior-green", formType: "form", formLabelZh: "Green", nameEn: "Minior Green", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10139.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10139.png", types: ["Rock", "Flying"], stats: { hp: 60, attack: 100, defense: 60, spAtk: 100, spDef: 60, speed: 120 }, height: 0.3, weight: 0.3, ability: "shields-down" }
  ],
  777: [
    { slug: "togedemaru-totem", formType: "form", formLabelZh: "Totem", nameEn: "Togedemaru Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10154.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10154.png", types: ["Electric", "Steel"], stats: { hp: 65, attack: 98, defense: 63, spAtk: 40, spDef: 73, speed: 96 }, height: 0.6, weight: 13, ability: "iron-barbs" }
  ],
  778: [
    { slug: "mimikyu-totem-disguised", formType: "form", formLabelZh: "Totem Disguised", nameEn: "Mimikyu Totem Disguised", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10144.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10144.png", types: ["Ghost", "Fairy"], stats: { hp: 55, attack: 90, defense: 80, spAtk: 50, spDef: 105, speed: 96 }, height: 0.4, weight: 2.8, ability: "disguise" },
    { slug: "mimikyu-totem-busted", formType: "form", formLabelZh: "Totem Busted", nameEn: "Mimikyu Totem Busted", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10145.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10145.png", types: ["Ghost", "Fairy"], stats: { hp: 55, attack: 90, defense: 80, spAtk: 50, spDef: 105, speed: 96 }, height: 0.4, weight: 2.8, ability: "disguise" },
    { slug: "mimikyu-busted", formType: "form", formLabelZh: "Busted", nameEn: "Mimikyu Busted", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10143.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10143.png", types: ["Ghost", "Fairy"], stats: { hp: 55, attack: 90, defense: 80, spAtk: 50, spDef: 105, speed: 96 }, height: 0.2, weight: 0.7, ability: "disguise" }
  ],
  784: [
    { slug: "kommo-o-totem", formType: "form", formLabelZh: "O Totem", nameEn: "Kommo O Totem", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10146.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10146.png", types: ["Dragon", "Fighting"], stats: { hp: 75, attack: 110, defense: 125, spAtk: 100, spDef: 105, speed: 85 }, height: 2.4, weight: 207.5, ability: "bulletproof" }
  ],
  800: [
    { slug: "necrozma-ultra", formType: "form", formLabelZh: "Ultra", nameEn: "Necrozma Ultra", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10157.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10157.png", types: ["Psychic", "Dragon"], stats: { hp: 97, attack: 167, defense: 97, spAtk: 167, spDef: 97, speed: 129 }, height: 7.5, weight: 230, ability: "neuroforce" },
    { slug: "necrozma-dusk", formType: "form", formLabelZh: "Dusk", nameEn: "Necrozma Dusk", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10155.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10155.png", types: ["Psychic", "Steel"], stats: { hp: 97, attack: 157, defense: 127, spAtk: 113, spDef: 109, speed: 77 }, height: 3.8, weight: 460, ability: "prism-armor" },
    { slug: "necrozma-dawn", formType: "form", formLabelZh: "Dawn", nameEn: "Necrozma Dawn", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10156.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10156.png", types: ["Psychic", "Ghost"], stats: { hp: 97, attack: 113, defense: 109, spAtk: 157, spDef: 127, speed: 77 }, height: 4.2, weight: 350, ability: "prism-armor" }
  ],
  801: [
    { slug: "magearna-original", formType: "form", formLabelZh: "Original", nameEn: "Magearna Original", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10147.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10147.png", types: ["Steel", "Fairy"], stats: { hp: 80, attack: 95, defense: 115, spAtk: 130, spDef: 115, speed: 65 }, height: 1, weight: 80.5, ability: "soul-heart" }
  ],
  809: [
    { slug: "melmetal-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Melmetal Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10208.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10208.png", types: ["Steel"], stats: { hp: 135, attack: 143, defense: 143, spAtk: 80, spDef: 65, speed: 34 }, height: 25, weight: 1e3, ability: "iron-fist" }
  ],
  812: [
    { slug: "rillaboom-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Rillaboom Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10209.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10209.png", types: ["Grass"], stats: { hp: 100, attack: 125, defense: 90, spAtk: 60, spDef: 70, speed: 85 }, height: 28, weight: 1e3, ability: "overgrow" }
  ],
  815: [
    { slug: "cinderace-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Cinderace Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10210.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10210.png", types: ["Fire"], stats: { hp: 80, attack: 116, defense: 75, spAtk: 65, spDef: 75, speed: 119 }, height: 27, weight: 1e3, ability: "blaze" }
  ],
  818: [
    { slug: "inteleon-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Inteleon Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10211.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10211.png", types: ["Water"], stats: { hp: 70, attack: 85, defense: 65, spAtk: 125, spDef: 65, speed: 120 }, height: 40, weight: 1e3, ability: "torrent" }
  ],
  823: [
    { slug: "corviknight-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Corviknight Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10212.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10212.png", types: ["Flying", "Steel"], stats: { hp: 98, attack: 87, defense: 105, spAtk: 53, spDef: 85, speed: 67 }, height: 14, weight: 1e3, ability: "pressure" }
  ],
  826: [
    { slug: "orbeetle-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Orbeetle Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10213.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10213.png", types: ["Bug", "Psychic"], stats: { hp: 60, attack: 45, defense: 110, spAtk: 80, spDef: 120, speed: 90 }, height: 14, weight: 1e3, ability: "swarm" }
  ],
  834: [
    { slug: "drednaw-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Drednaw Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10214.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10214.png", types: ["Water", "Rock"], stats: { hp: 90, attack: 115, defense: 90, spAtk: 48, spDef: 68, speed: 74 }, height: 24, weight: 1e3, ability: "strong-jaw" }
  ],
  839: [
    { slug: "coalossal-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Coalossal Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10215.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10215.png", types: ["Rock", "Fire"], stats: { hp: 110, attack: 80, defense: 120, spAtk: 80, spDef: 90, speed: 30 }, height: 42, weight: 1e3, ability: "steam-engine" }
  ],
  841: [
    { slug: "flapple-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Flapple Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10216.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10216.png", types: ["Grass", "Dragon"], stats: { hp: 70, attack: 110, defense: 80, spAtk: 95, spDef: 60, speed: 70 }, height: 24, weight: 1e3, ability: "ripen" }
  ],
  842: [
    { slug: "appletun-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Appletun Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10217.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10217.png", types: ["Grass", "Dragon"], stats: { hp: 110, attack: 85, defense: 80, spAtk: 100, spDef: 80, speed: 30 }, height: 24, weight: 1e3, ability: "ripen" }
  ],
  844: [
    { slug: "sandaconda-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Sandaconda Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10218.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10218.png", types: ["Ground"], stats: { hp: 72, attack: 107, defense: 125, spAtk: 65, spDef: 70, speed: 71 }, height: 22, weight: 1e3, ability: "sand-spit" }
  ],
  845: [
    { slug: "cramorant-gorging", formType: "form", formLabelZh: "Gorging", nameEn: "Cramorant Gorging", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10183.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10183.png", types: ["Flying", "Water"], stats: { hp: 70, attack: 85, defense: 55, spAtk: 85, spDef: 95, speed: 85 }, height: 0.8, weight: 18, ability: "gulp-missile" },
    { slug: "cramorant-gulping", formType: "form", formLabelZh: "Gulping", nameEn: "Cramorant Gulping", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10182.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10182.png", types: ["Flying", "Water"], stats: { hp: 70, attack: 85, defense: 55, spAtk: 85, spDef: 95, speed: 85 }, height: 0.8, weight: 18, ability: "gulp-missile" }
  ],
  849: [
    { slug: "toxtricity-amped-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Toxtricity Amped Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10219.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10219.png", types: ["Electric", "Poison"], stats: { hp: 75, attack: 98, defense: 70, spAtk: 114, spDef: 70, speed: 75 }, height: 24, weight: 1e3, ability: "punk-rock" },
    { slug: "toxtricity-low-key-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Toxtricity Low Key Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10228.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10228.png", types: ["Electric", "Poison"], stats: { hp: 75, attack: 98, defense: 70, spAtk: 114, spDef: 70, speed: 75 }, height: 24, weight: 1e3, ability: "punk-rock" },
    { slug: "toxtricity-low-key", formType: "form", formLabelZh: "Low Key", nameEn: "Toxtricity Low Key", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10184.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10184.png", types: ["Electric", "Poison"], stats: { hp: 75, attack: 98, defense: 70, spAtk: 114, spDef: 70, speed: 75 }, height: 1.6, weight: 40, ability: "punk-rock" }
  ],
  851: [
    { slug: "centiskorch-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Centiskorch Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10220.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10220.png", types: ["Fire", "Bug"], stats: { hp: 100, attack: 115, defense: 65, spAtk: 90, spDef: 90, speed: 65 }, height: 75, weight: 1e3, ability: "flash-fire" }
  ],
  858: [
    { slug: "hatterene-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Hatterene Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10221.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10221.png", types: ["Psychic", "Fairy"], stats: { hp: 57, attack: 90, defense: 95, spAtk: 136, spDef: 103, speed: 29 }, height: 26, weight: 1e3, ability: "healer" }
  ],
  861: [
    { slug: "grimmsnarl-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Grimmsnarl Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10222.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10222.png", types: ["Dark", "Fairy"], stats: { hp: 95, attack: 120, defense: 65, spAtk: 95, spDef: 75, speed: 60 }, height: 32, weight: 1e3, ability: "prankster" }
  ],
  869: [
    { slug: "alcremie-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Alcremie Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10223.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10223.png", types: ["Fairy"], stats: { hp: 65, attack: 60, defense: 75, spAtk: 110, spDef: 121, speed: 64 }, height: 30, weight: 1e3, ability: "sweet-veil" }
  ],
  875: [
    { slug: "eiscue-noice", formType: "form", formLabelZh: "Noice", nameEn: "Eiscue Noice", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10185.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10185.png", types: ["Ice"], stats: { hp: 75, attack: 80, defense: 70, spAtk: 65, spDef: 50, speed: 130 }, height: 1.4, weight: 89, ability: "ice-face" }
  ],
  876: [
    { slug: "indeedee-female", formType: "form", formLabelZh: "Female", nameEn: "Indeedee Female", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10186.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10186.png", types: ["Psychic", "Normal"], stats: { hp: 70, attack: 55, defense: 65, spAtk: 95, spDef: 105, speed: 85 }, height: 0.9, weight: 28, ability: "own-tempo" }
  ],
  877: [
    { slug: "morpeko-hangry", formType: "form", formLabelZh: "Hangry", nameEn: "Morpeko Hangry", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10187.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10187.png", types: ["Electric", "Dark"], stats: { hp: 58, attack: 95, defense: 58, spAtk: 70, spDef: 58, speed: 97 }, height: 0.3, weight: 3, ability: "hunger-switch" }
  ],
  879: [
    { slug: "copperajah-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Copperajah Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10224.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10224.png", types: ["Steel"], stats: { hp: 122, attack: 130, defense: 69, spAtk: 80, spDef: 69, speed: 30 }, height: 23, weight: 1e3, ability: "sheer-force" }
  ],
  884: [
    { slug: "duraludon-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Duraludon Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10225.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10225.png", types: ["Steel", "Dragon"], stats: { hp: 70, attack: 95, defense: 115, spAtk: 120, spDef: 50, speed: 85 }, height: 43, weight: 1e3, ability: "light-metal" }
  ],
  888: [
    { slug: "zacian-crowned", formType: "form", formLabelZh: "Crowned", nameEn: "Zacian Crowned", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10188.png", types: ["Fairy", "Steel"], stats: { hp: 92, attack: 150, defense: 115, spAtk: 80, spDef: 115, speed: 148 }, height: 2.8, weight: 355, ability: "intrepid-sword" }
  ],
  889: [
    { slug: "zamazenta-crowned", formType: "form", formLabelZh: "Crowned", nameEn: "Zamazenta Crowned", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10189.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10189.png", types: ["Fighting", "Steel"], stats: { hp: 92, attack: 120, defense: 140, spAtk: 80, spDef: 140, speed: 128 }, height: 2.9, weight: 785, ability: "dauntless-shield" }
  ],
  890: [
    { slug: "eternatus-eternamax", formType: "form", formLabelZh: "Eternamax", nameEn: "Eternatus Eternamax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10190.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10190.png", types: ["Poison", "Dragon"], stats: { hp: 255, attack: 115, defense: 250, spAtk: 125, spDef: 250, speed: 130 }, height: 100, weight: 0, ability: "pressure" }
  ],
  892: [
    { slug: "urshifu-single-strike-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Urshifu Single Strike Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10226.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10226.png", types: ["Fighting", "Dark"], stats: { hp: 100, attack: 130, defense: 100, spAtk: 63, spDef: 60, speed: 97 }, height: 29, weight: 1e3, ability: "unseen-fist" },
    { slug: "urshifu-rapid-strike-gmax", formType: "gmax", formLabelZh: "\u6781\u5DE8\u5316", nameEn: "Urshifu Rapid Strike Gmax", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10227.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10227.png", types: ["Fighting", "Water"], stats: { hp: 100, attack: 130, defense: 100, spAtk: 63, spDef: 60, speed: 97 }, height: 26, weight: 1e3, ability: "unseen-fist" },
    { slug: "urshifu-rapid-strike", formType: "form", formLabelZh: "Rapid Strike", nameEn: "Urshifu Rapid Strike", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10191.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10191.png", types: ["Fighting", "Water"], stats: { hp: 100, attack: 130, defense: 100, spAtk: 63, spDef: 60, speed: 97 }, height: 1.9, weight: 105, ability: "unseen-fist" }
  ],
  893: [
    { slug: "zarude-dada", formType: "form", formLabelZh: "Dada", nameEn: "Zarude Dada", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10192.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10192.png", types: ["Dark", "Grass"], stats: { hp: 105, attack: 120, defense: 105, spAtk: 70, spDef: 95, speed: 105 }, height: 1.8, weight: 70, ability: "leaf-guard" }
  ],
  898: [
    { slug: "calyrex-ice", formType: "form", formLabelZh: "Ice", nameEn: "Calyrex Ice", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10193.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10193.png", types: ["Psychic", "Ice"], stats: { hp: 100, attack: 165, defense: 150, spAtk: 85, spDef: 130, speed: 50 }, height: 2.4, weight: 809.1, ability: "as-one-glastrier" },
    { slug: "calyrex-shadow", formType: "form", formLabelZh: "Shadow", nameEn: "Calyrex Shadow", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10194.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10194.png", types: ["Psychic", "Ghost"], stats: { hp: 100, attack: 85, defense: 80, spAtk: 165, spDef: 100, speed: 150 }, height: 2.4, weight: 53.6, ability: "as-one-spectrier" }
  ],
  901: [
    { slug: "ursaluna-bloodmoon", formType: "form", formLabelZh: "Bloodmoon", nameEn: "Ursaluna Bloodmoon", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10272.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10272.png", types: ["Ground", "Normal"], stats: { hp: 113, attack: 70, defense: 120, spAtk: 135, spDef: 65, speed: 52 }, height: 2.4, weight: 290, ability: "minds-eye" }
  ],
  902: [
    { slug: "basculegion-female", formType: "form", formLabelZh: "Female", nameEn: "Basculegion Female", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10248.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10248.png", types: ["Water", "Ghost"], stats: { hp: 120, attack: 92, defense: 65, spAtk: 100, spDef: 75, speed: 78 }, height: 3, weight: 110, ability: "swift-swim" }
  ],
  905: [
    { slug: "enamorus-therian", formType: "form", formLabelZh: "Therian", nameEn: "Enamorus Therian", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10249.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10249.png", types: ["Fairy", "Flying"], stats: { hp: 74, attack: 115, defense: 110, spAtk: 135, spDef: 100, speed: 46 }, height: 1.6, weight: 48, ability: "overcoat" }
  ],
  916: [
    { slug: "oinkologne-female", formType: "form", formLabelZh: "Female", nameEn: "Oinkologne Female", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10254.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10254.png", types: ["Normal"], stats: { hp: 115, attack: 90, defense: 70, spAtk: 59, spDef: 90, speed: 65 }, height: 1, weight: 120, ability: "aroma-veil" }
  ],
  925: [
    { slug: "maushold-family-of-three", formType: "form", formLabelZh: "Family Of Three", nameEn: "Maushold Family Of Three", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10257.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10257.png", types: ["Normal"], stats: { hp: 74, attack: 75, defense: 70, spAtk: 65, spDef: 75, speed: 111 }, height: 0.3, weight: 2.3, ability: "friend-guard" }
  ],
  931: [
    { slug: "squawkabilly-blue-plumage", formType: "form", formLabelZh: "Blue Plumage", nameEn: "Squawkabilly Blue Plumage", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10260.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10260.png", types: ["Normal", "Flying"], stats: { hp: 82, attack: 96, defense: 51, spAtk: 45, spDef: 51, speed: 92 }, height: 0.6, weight: 2.4, ability: "intimidate" },
    { slug: "squawkabilly-white-plumage", formType: "form", formLabelZh: "White Plumage", nameEn: "Squawkabilly White Plumage", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10262.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10262.png", types: ["Normal", "Flying"], stats: { hp: 82, attack: 96, defense: 51, spAtk: 45, spDef: 51, speed: 92 }, height: 0.6, weight: 2.4, ability: "intimidate" },
    { slug: "squawkabilly-yellow-plumage", formType: "form", formLabelZh: "Yellow Plumage", nameEn: "Squawkabilly Yellow Plumage", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10261.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10261.png", types: ["Normal", "Flying"], stats: { hp: 82, attack: 96, defense: 51, spAtk: 45, spDef: 51, speed: 92 }, height: 0.6, weight: 2.4, ability: "intimidate" }
  ],
  964: [
    { slug: "palafin-hero", formType: "form", formLabelZh: "Hero", nameEn: "Palafin Hero", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10256.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10256.png", types: ["Water"], stats: { hp: 100, attack: 160, defense: 97, spAtk: 106, spDef: 87, speed: 100 }, height: 1.8, weight: 97.4, ability: "zero-to-hero" }
  ],
  978: [
    { slug: "tatsugiri-droopy", formType: "form", formLabelZh: "Droopy", nameEn: "Tatsugiri Droopy", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10258.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10258.png", types: ["Dragon", "Water"], stats: { hp: 68, attack: 50, defense: 60, spAtk: 120, spDef: 95, speed: 82 }, height: 0.3, weight: 8, ability: "commander" },
    { slug: "tatsugiri-stretchy", formType: "form", formLabelZh: "Stretchy", nameEn: "Tatsugiri Stretchy", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10259.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10259.png", types: ["Dragon", "Water"], stats: { hp: 68, attack: 50, defense: 60, spAtk: 120, spDef: 95, speed: 82 }, height: 0.3, weight: 8, ability: "commander" }
  ],
  982: [
    { slug: "dudunsparce-three-segment", formType: "form", formLabelZh: "Three Segment", nameEn: "Dudunsparce Three Segment", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10255.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10255.png", types: ["Normal"], stats: { hp: 125, attack: 100, defense: 80, spAtk: 85, spDef: 75, speed: 55 }, height: 4.5, weight: 47.4, ability: "serene-grace" }
  ],
  999: [
    { slug: "gimmighoul-roaming", formType: "form", formLabelZh: "Roaming", nameEn: "Gimmighoul Roaming", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10263.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10263.png", types: ["Ghost"], stats: { hp: 45, attack: 30, defense: 25, spAtk: 75, spDef: 45, speed: 80 }, height: 0.1, weight: 1, ability: "run-away" }
  ],
  1007: [
    { slug: "koraidon-sprinting-build", formType: "form", formLabelZh: "Sprinting Build", nameEn: "Koraidon Sprinting Build", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1007.png", types: ["Fighting", "Dragon"], stats: { hp: 100, attack: 135, defense: 115, spAtk: 85, spDef: 100, speed: 135 }, height: 3.5, weight: 303, ability: "orichalcum-pulse" },
    { slug: "koraidon-swimming-build", formType: "form", formLabelZh: "Swimming Build", nameEn: "Koraidon Swimming Build", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1007.png", types: ["Fighting", "Dragon"], stats: { hp: 100, attack: 135, defense: 115, spAtk: 85, spDef: 100, speed: 135 }, height: 3.5, weight: 303, ability: "orichalcum-pulse" },
    { slug: "koraidon-limited-build", formType: "form", formLabelZh: "Limited Build", nameEn: "Koraidon Limited Build", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1007.png", types: ["Fighting", "Dragon"], stats: { hp: 100, attack: 135, defense: 115, spAtk: 85, spDef: 100, speed: 135 }, height: 3.5, weight: 303, ability: "orichalcum-pulse" },
    { slug: "koraidon-gliding-build", formType: "form", formLabelZh: "Gliding Build", nameEn: "Koraidon Gliding Build", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1007.png", types: ["Fighting", "Dragon"], stats: { hp: 100, attack: 135, defense: 115, spAtk: 85, spDef: 100, speed: 135 }, height: 3.5, weight: 303, ability: "orichalcum-pulse" }
  ],
  1008: [
    { slug: "miraidon-glide-mode", formType: "form", formLabelZh: "Glide Mode", nameEn: "Miraidon Glide Mode", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1008.png", types: ["Electric", "Dragon"], stats: { hp: 100, attack: 85, defense: 100, spAtk: 135, spDef: 115, speed: 135 }, height: 2.8, weight: 240, ability: "hadron-engine" },
    { slug: "miraidon-aquatic-mode", formType: "form", formLabelZh: "Aquatic Mode", nameEn: "Miraidon Aquatic Mode", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1008.png", types: ["Electric", "Dragon"], stats: { hp: 100, attack: 85, defense: 100, spAtk: 135, spDef: 115, speed: 135 }, height: 2.8, weight: 240, ability: "hadron-engine" },
    { slug: "miraidon-low-power-mode", formType: "form", formLabelZh: "Low Power Mode", nameEn: "Miraidon Low Power Mode", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1008.png", types: ["Electric", "Dragon"], stats: { hp: 100, attack: 85, defense: 100, spAtk: 135, spDef: 115, speed: 135 }, height: 2.8, weight: 240, ability: "hadron-engine" },
    { slug: "miraidon-drive-mode", formType: "form", formLabelZh: "Drive Mode", nameEn: "Miraidon Drive Mode", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1008.png", types: ["Electric", "Dragon"], stats: { hp: 100, attack: 85, defense: 100, spAtk: 135, spDef: 115, speed: 135 }, height: 2.8, weight: 240, ability: "hadron-engine" }
  ],
  1017: [
    { slug: "ogerpon-hearthflame-mask", formType: "form", formLabelZh: "Hearthflame Mask", nameEn: "Ogerpon Hearthflame Mask", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10274.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10274.png", types: ["Grass", "Fire"], stats: { hp: 80, attack: 120, defense: 84, spAtk: 60, spDef: 96, speed: 110 }, height: 1.2, weight: 39.8, ability: "mold-breaker" },
    { slug: "ogerpon-cornerstone-mask", formType: "form", formLabelZh: "Cornerstone Mask", nameEn: "Ogerpon Cornerstone Mask", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10275.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10275.png", types: ["Grass", "Rock"], stats: { hp: 80, attack: 120, defense: 84, spAtk: 60, spDef: 96, speed: 110 }, height: 1.2, weight: 39.8, ability: "sturdy" },
    { slug: "ogerpon-wellspring-mask", formType: "form", formLabelZh: "Wellspring Mask", nameEn: "Ogerpon Wellspring Mask", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10273.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10273.png", types: ["Grass", "Water"], stats: { hp: 80, attack: 120, defense: 84, spAtk: 60, spDef: 96, speed: 110 }, height: 1.2, weight: 39.8, ability: "water-absorb" }
  ],
  1024: [
    { slug: "terapagos-terastal", formType: "form", formLabelZh: "Terastal", nameEn: "Terapagos Terastal", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10276.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/10276.png", types: ["Normal"], stats: { hp: 95, attack: 95, defense: 110, spAtk: 105, spDef: 110, speed: 85 }, height: 0.3, weight: 16, ability: "tera-shell" },
    { slug: "terapagos-stellar", formType: "form", formLabelZh: "Stellar", nameEn: "Terapagos Stellar", imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10277.png", shinyImageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/10277.png", types: ["Normal"], stats: { hp: 160, attack: 105, defense: 110, spAtk: 130, spDef: 110, speed: 85 }, height: 1.7, weight: 77, ability: "teraform-zero" }
  ]
};

// src/data/chineseNames.ts
var OFFICIAL_ZH = {
  1: "\u5999\u86D9\u79CD\u5B50",
  2: "\u5999\u86D9\u8349",
  3: "\u5999\u86D9\u82B1",
  4: "\u5C0F\u706B\u9F99",
  5: "\u706B\u6050\u9F99",
  6: "\u55B7\u706B\u9F99",
  7: "\u6770\u5C3C\u9F9F",
  8: "\u5361\u54AA\u9F9F",
  9: "\u6C34\u7BAD\u9F9F",
  10: "\u7EFF\u6BDB\u866B",
  11: "\u94C1\u7532\u86F9",
  12: "\u5DF4\u5927\u8776",
  13: "\u72EC\u89D2\u866B",
  14: "\u94C1\u58F3\u86F9",
  15: "\u5927\u9488\u8702",
  16: "\u6CE2\u6CE2",
  17: "\u6BD4\u6BD4\u9E1F",
  18: "\u5927\u6BD4\u9E1F",
  19: "\u5C0F\u62C9\u8FBE",
  20: "\u62C9\u8FBE",
  21: "\u70C8\u96C0",
  22: "\u5927\u5634\u96C0",
  23: "\u963F\u67CF\u86C7",
  24: "\u963F\u67CF\u602A",
  25: "\u76AE\u5361\u4E18",
  26: "\u96F7\u4E18",
  27: "\u7A7F\u5C71\u9F20",
  28: "\u7A7F\u5C71\u738B",
  29: "\u5C3C\u591A\u5170",
  30: "\u5C3C\u591A\u5A1C",
  31: "\u5C3C\u591A\u540E",
  32: "\u5C3C\u591A\u6717",
  33: "\u5C3C\u591A\u529B\u8BFA",
  34: "\u5C3C\u591A\u738B",
  35: "\u76AE\u76AE",
  36: "\u76AE\u53EF\u897F",
  37: "\u516D\u5C3E",
  38: "\u4E5D\u5C3E",
  39: "\u80D6\u4E01",
  40: "\u80D6\u53EF\u4E01",
  41: "\u8D85\u97F3\u8760",
  42: "\u5927\u5634\u8760",
  43: "\u8D70\u8DEF\u8349",
  44: "\u81ED\u81ED\u82B1",
  45: "\u9738\u738B\u82B1",
  46: "\u6D3E\u62C9\u65AF",
  47: "\u6D3E\u62C9\u65AF\u7279",
  48: "\u6BDB\u7403",
  49: "\u6469\u9C81\u86FE",
  50: "\u5730\u9F20",
  51: "\u4E09\u5730\u9F20",
  52: "\u55B5\u55B5",
  53: "\u732B\u8001\u5927",
  54: "\u53EF\u8FBE\u9E2D",
  55: "\u54E5\u8FBE\u9E2D",
  56: "\u7334\u602A",
  57: "\u706B\u66B4\u7334",
  58: "\u5361\u8482\u72D7",
  59: "\u98CE\u901F\u72D7",
  60: "\u868A\u9999\u874C\u86AA",
  61: "\u868A\u9999\u541B",
  62: "\u868A\u9999\u6CF3\u58EB",
  63: "\u51EF\u897F",
  64: "\u52C7\u57FA\u62C9",
  65: "\u80E1\u5730",
  66: "\u8155\u529B",
  67: "\u8C6A\u529B",
  68: "\u602A\u529B",
  69: "\u5587\u53ED\u82BD",
  70: "\u53E3\u5446\u82B1",
  71: "\u5927\u98DF\u82B1",
  72: "\u739B\u7459\u6C34\u6BCD",
  73: "\u6BD2\u523A\u6C34\u6BCD",
  74: "\u5C0F\u62F3\u77F3",
  75: "\u9686\u9686\u77F3",
  76: "\u9686\u9686\u5CA9",
  77: "\u5C0F\u706B\u9A6C",
  78: "\u70C8\u7130\u9A6C",
  79: "\u5446\u5446\u517D",
  80: "\u5446\u58F3\u517D",
  81: "\u5C0F\u78C1\u602A",
  82: "\u4E09\u5408\u4E00\u78C1\u602A",
  83: "\u5927\u8471\u9E2D",
  84: "\u561F\u561F",
  85: "\u561F\u561F\u5229",
  86: "\u5C0F\u6D77\u72EE",
  87: "\u767D\u6D77\u72EE",
  88: "\u81ED\u6CE5",
  89: "\u81ED\u81ED\u6CE5",
  90: "\u5927\u820C\u8D1D",
  91: "\u523A\u7532\u8D1D",
  92: "\u9B3C\u65AF",
  93: "\u9B3C\u65AF\u901A",
  94: "\u803F\u9B3C",
  95: "\u5927\u5CA9\u86C7",
  96: "\u50AC\u7720\u8C98",
  97: "\u5F15\u68A6\u8C98\u4EBA",
  98: "\u5927\u94B3\u87F9",
  99: "\u5DE8\u94B3\u87F9",
  100: "\u9739\u96F3\u7535\u7403",
  101: "\u987D\u76AE\u96F7\u5F39",
  102: "\u86CB\u86CB",
  103: "\u6930\u86CB\u6811",
  104: "\u5361\u62C9\u5361\u62C9",
  105: "\u560E\u5566\u560E\u5566",
  106: "\u98DE\u817F\u90CE",
  107: "\u5FEB\u62F3\u90CE",
  108: "\u5927\u820C\u5934",
  109: "\u74E6\u65AF\u5F39",
  110: "\u53CC\u5F39\u74E6\u65AF",
  111: "\u72EC\u89D2\u7280\u725B",
  112: "\u94BB\u89D2\u7280\u517D",
  113: "\u5409\u5229\u86CB",
  114: "\u8513\u85E4\u602A",
  115: "\u888B\u517D",
  116: "\u58A8\u6D77\u9A6C",
  117: "\u6D77\u523A\u9F99",
  118: "\u89D2\u91D1\u9C7C",
  119: "\u91D1\u9C7C\u738B",
  120: "\u6D77\u661F\u661F",
  121: "\u5B9D\u77F3\u6D77\u661F",
  122: "\u9B54\u5899\u4EBA\u5076",
  123: "\u98DE\u5929\u87B3\u8782",
  124: "\u8FF7\u5507\u59D0",
  125: "\u7535\u51FB\u517D",
  126: "\u9E2D\u5634\u706B\u517D",
  127: "\u51EF\u7F57\u65AF",
  128: "\u80AF\u6CF0\u7F57",
  129: "\u9CA4\u9C7C\u738B",
  130: "\u66B4\u9CA4\u9F99",
  131: "\u62C9\u666E\u62C9\u65AF",
  132: "\u767E\u53D8\u602A",
  133: "\u4F0A\u5E03",
  134: "\u6C34\u4F0A\u5E03",
  135: "\u96F7\u4F0A\u5E03",
  136: "\u706B\u4F0A\u5E03",
  137: "\u591A\u8FB9\u517D",
  138: "\u83CA\u77F3\u517D",
  139: "\u591A\u523A\u83CA\u77F3\u517D",
  140: "\u5316\u77F3\u76D4",
  141: "\u9570\u5200\u76D4",
  142: "\u5316\u77F3\u7FFC\u9F99",
  143: "\u5361\u6BD4\u517D",
  144: "\u6025\u51BB\u9E1F",
  145: "\u95EA\u7535\u9E1F",
  146: "\u706B\u7130\u9E1F",
  147: "\u8FF7\u4F60\u9F99",
  148: "\u54C8\u514B\u9F99",
  149: "\u5FEB\u9F99",
  150: "\u8D85\u68A6",
  151: "\u68A6\u5E7B",
  152: "\u83CA\u8349\u53F6",
  153: "\u6708\u6842\u53F6",
  154: "\u5927\u7AFA\u8475",
  155: "\u706B\u7403\u9F20",
  156: "\u706B\u5CA9\u9F20",
  157: "\u706B\u66B4\u517D",
  158: "\u5C0F\u952F\u9CC4",
  159: "\u84DD\u9CC4",
  160: "\u5927\u529B\u9CC4",
  161: "\u5C3E\u7ACB",
  162: "\u5927\u5C3E\u7ACB",
  163: "\u5495\u5495",
  164: "\u732B\u5934\u591C\u9E70",
  165: "\u82AD\u74E2\u866B",
  166: "\u5B89\u74E2\u866B",
  167: "\u5706\u4E1D\u86DB",
  168: "\u963F\u5229\u591A\u65AF",
  169: "\u53C9\u5B57\u8760",
  170: "\u706F\u7B3C\u9C7C",
  171: "\u7535\u706F\u602A",
  172: "\u76AE\u4E18",
  173: "\u76AE\u5B9D\u5B9D",
  174: "\u5B9D\u5B9D\u4E01",
  175: "\u6CE2\u514B\u6BD4",
  176: "\u6CE2\u514B\u57FA\u53E4",
  177: "\u5929\u7136\u96C0",
  178: "\u5929\u7136\u9E1F",
  179: "\u54A9\u5229\u7F8A",
  180: "\u8338\u8338\u7F8A",
  181: "\u7535\u9F99",
  182: "\u7F8E\u4E3D\u82B1",
  183: "\u739B\u529B\u9732",
  184: "\u739B\u529B\u9732\u4E3D",
  185: "\u6811\u624D\u602A",
  186: "\u868A\u9999\u86D9\u7687",
  187: "\u6BFD\u5B50\u8349",
  188: "\u6BFD\u5B50\u82B1",
  189: "\u6BFD\u5B50\u68C9",
  190: "\u957F\u5C3E\u602A\u624B",
  191: "\u5411\u65E5\u79CD\u5B50",
  192: "\u5411\u65E5\u82B1\u602A",
  193: "\u873B\u873B\u8713",
  194: "\u4E4C\u6CE2",
  195: "\u6CBC\u738B",
  196: "\u592A\u9633\u4F0A\u5E03",
  197: "\u6708\u4EAE\u4F0A\u5E03",
  198: "\u9ED1\u6697\u9E26",
  199: "\u5446\u5446\u738B",
  200: "\u68A6\u5996",
  201: "\u672A\u77E5\u56FE\u817E",
  202: "\u679C\u7136\u7FC1",
  203: "\u9E92\u9E9F\u5947",
  204: "\u699B\u679C\u7403",
  205: "\u4F5B\u70C8\u6258\u65AF",
  206: "\u571F\u9F99\u5F1F\u5F1F",
  207: "\u5929\u874E",
  208: "\u5927\u94A2\u86C7",
  209: "\u5E03\u9C81",
  210: "\u5E03\u9C81\u7687",
  211: "\u5343\u9488\u9C7C",
  212: "\u5DE8\u94B3\u87B3\u8782",
  213: "\u58F6\u58F6",
  214: "\u8D6B\u62C9\u514B\u7F57\u65AF",
  215: "\u72C3\u62C9",
  216: "\u718A\u5B9D\u5B9D",
  217: "\u5708\u5708\u718A",
  218: "\u7194\u5CA9\u866B",
  219: "\u7194\u5CA9\u8717\u725B",
  220: "\u5C0F\u5C71\u732A",
  221: "\u957F\u6BDB\u732A",
  222: "\u592A\u9633\u73CA\u745A",
  223: "\u94C1\u70AE\u9C7C",
  224: "\u7AE0\u9C7C\u6876",
  225: "\u4FE1\u4F7F\u9E1F",
  226: "\u5DE8\u7FC5\u98DE\u9C7C",
  227: "\u76D4\u7532\u9E1F",
  228: "\u6234\u9C81\u6BD4",
  229: "\u9ED1\u9C81\u52A0",
  230: "\u523A\u9F99\u738B",
  231: "\u5C0F\u5C0F\u8C61",
  232: "\u987F\u7532",
  233: "\u591A\u8FB9\u517D\uFF12\u578B",
  234: "\u60CA\u89D2\u9E7F",
  235: "\u56FE\u56FE\u72AC",
  236: "\u65E0\u754F\u5C0F\u5B50",
  237: "\u6218\u821E\u90CE",
  238: "\u8FF7\u5507\u5A03",
  239: "\u7535\u51FB\u602A",
  240: "\u9E2D\u5634\u5B9D\u5B9D",
  241: "\u5927\u5976\u7F50",
  242: "\u5E78\u798F\u86CB",
  243: "\u96F7\u516C",
  244: "\u708E\u5E1D",
  245: "\u6C34\u541B",
  246: "\u5E7C\u57FA\u62C9\u65AF",
  247: "\u6C99\u57FA\u62C9\u65AF",
  248: "\u73ED\u57FA\u62C9\u65AF",
  249: "\u6D1B\u5947\u4E9A",
  250: "\u51E4\u738B",
  251: "\u65F6\u62C9\u6BD4",
  252: "\u6728\u5B88\u5BAB",
  253: "\u68EE\u6797\u8725\u8734",
  254: "\u8725\u8734\u738B",
  255: "\u706B\u7A1A\u9E21",
  256: "\u529B\u58EE\u9E21",
  257: "\u706B\u7130\u9E21",
  258: "\u6C34\u8DC3\u9C7C",
  259: "\u6CBC\u8DC3\u9C7C",
  260: "\u5DE8\u6CBC\u602A",
  261: "\u571F\u72FC\u72AC",
  262: "\u5927\u72FC\u72AC",
  263: "\u86C7\u7EB9\u718A",
  264: "\u76F4\u51B2\u718A",
  265: "\u523A\u5C3E\u866B",
  266: "\u7532\u58F3\u8327",
  267: "\u72E9\u730E\u51E4\u8776",
  268: "\u76FE\u7532\u8327",
  269: "\u6BD2\u7C89\u86FE",
  270: "\u83B2\u53F6\u7AE5\u5B50",
  271: "\u83B2\u5E3D\u5C0F\u7AE5",
  272: "\u4E50\u5929\u6CB3\u7AE5",
  273: "\u6A61\u5B9E\u679C",
  274: "\u957F\u9F3B\u53F6",
  275: "\u72E1\u733E\u5929\u72D7",
  276: "\u50B2\u9AA8\u71D5",
  277: "\u5927\u738B\u71D5",
  278: "\u957F\u7FC5\u9E25",
  279: "\u5927\u5634\u9E25",
  280: "\u62C9\u9C81\u62C9\u4E1D",
  281: "\u5947\u9C81\u8389\u5B89",
  282: "\u6C99\u5948\u6735",
  283: "\u6E9C\u6E9C\u7CD6\u7403",
  284: "\u96E8\u7FC5\u86FE",
  285: "\u8611\u8611\u83C7",
  286: "\u6597\u7B20\u83C7",
  287: "\u61D2\u4EBA\u736D",
  288: "\u8FC7\u52A8\u733F",
  289: "\u8BF7\u5047\u738B",
  290: "\u571F\u5C45\u5FCD\u58EB",
  291: "\u94C1\u9762\u5FCD\u8005",
  292: "\u8131\u58F3\u5FCD\u8005",
  293: "\u5495\u599E\u599E",
  294: "\u543C\u7206\u5F39",
  295: "\u7206\u97F3\u602A",
  296: "\u5E55\u4E0B\u529B\u58EB",
  297: "\u94C1\u638C\u529B\u58EB",
  298: "\u9732\u529B\u4E3D",
  299: "\u671D\u5317\u9F3B",
  300: "\u5411\u5C3E\u55B5",
  301: "\u4F18\u96C5\u732B",
  302: "\u52FE\u9B42\u773C",
  303: "\u5927\u5634\u5A03",
  304: "\u53EF\u53EF\u591A\u62C9",
  305: "\u53EF\u591A\u62C9",
  306: "\u6CE2\u58EB\u53EF\u591A\u62C9",
  307: "\u739B\u6C99\u90A3",
  308: "\u6070\u96F7\u59C6",
  309: "\u843D\u96F7\u517D",
  310: "\u96F7\u7535\u517D",
  311: "\u6B63\u7535\u62CD\u62CD",
  312: "\u8D1F\u7535\u62CD\u62CD",
  313: "\u7535\u8424\u866B",
  314: "\u751C\u751C\u8424",
  315: "\u6BD2\u8537\u8587",
  316: "\u6EB6\u98DF\u517D",
  317: "\u541E\u98DF\u517D",
  318: "\u5229\u7259\u9C7C",
  319: "\u5DE8\u7259\u9CA8",
  320: "\u543C\u543C\u9CB8",
  321: "\u543C\u9CB8\u738B",
  322: "\u5446\u706B\u9A7C",
  323: "\u55B7\u706B\u9A7C",
  324: "\u7164\u70AD\u9F9F",
  325: "\u8DF3\u8DF3\u732A",
  326: "\u5657\u5657\u732A",
  327: "\u6643\u6643\u6591",
  328: "\u5927\u989A\u8681",
  329: "\u8D85\u97F3\u6CE2\u5E7C\u866B",
  330: "\u6C99\u6F20\u873B\u8713",
  331: "\u523A\u7403\u4ED9\u4EBA\u638C",
  332: "\u68A6\u6B4C\u4ED9\u4EBA\u638C",
  333: "\u9752\u7EF5\u9E1F",
  334: "\u4E03\u5915\u9752\u9E1F",
  335: "\u732B\u9F2C\u65A9",
  336: "\u996D\u5319\u86C7",
  337: "\u6708\u77F3",
  338: "\u592A\u9633\u5CA9",
  339: "\u6CE5\u6CE5\u9CC5",
  340: "\u9CB6\u9C7C\u738B",
  341: "\u9F99\u867E\u5C0F\u5175",
  342: "\u94C1\u87AF\u9F99\u867E",
  343: "\u5929\u79E4\u5076",
  344: "\u5FF5\u529B\u571F\u5076",
  345: "\u89E6\u624B\u767E\u5408",
  346: "\u6447\u7BEE\u767E\u5408",
  347: "\u592A\u53E4\u7FBD\u866B",
  348: "\u592A\u53E4\u76D4\u7532",
  349: "\u4E11\u4E11\u9C7C",
  350: "\u7F8E\u7EB3\u65AF",
  351: "\u98D8\u6D6E\u6CE1\u6CE1",
  352: "\u53D8\u9690\u9F99",
  353: "\u6028\u5F71\u5A03\u5A03",
  354: "\u8BC5\u5492\u5A03\u5A03",
  355: "\u591C\u5DE1\u7075",
  356: "\u5F77\u5FA8\u591C\u7075",
  357: "\u70ED\u5E26\u9F99",
  358: "\u98CE\u94C3\u94C3",
  359: "\u963F\u52C3\u68AD\u9C81",
  360: "\u5C0F\u679C\u7136",
  361: "\u96EA\u7AE5\u5B50",
  362: "\u51B0\u9B3C\u62A4",
  363: "\u6D77\u8C79\u7403",
  364: "\u6D77\u9B54\u72EE",
  365: "\u5E1D\u7259\u6D77\u72EE",
  366: "\u73CD\u73E0\u8D1D",
  367: "\u730E\u6591\u9C7C",
  368: "\u6A31\u82B1\u9C7C",
  369: "\u53E4\u7A7A\u68D8\u9C7C",
  370: "\u7231\u5FC3\u9C7C",
  371: "\u5B9D\u8D1D\u9F99",
  372: "\u7532\u58F3\u9F99",
  373: "\u66B4\u98DE\u9F99",
  374: "\u94C1\u54D1\u94C3",
  375: "\u91D1\u5C5E\u602A",
  376: "\u5DE8\u91D1\u602A",
  377: "\u96F7\u5409\u6D1B\u514B",
  378: "\u96F7\u5409\u827E\u65AF",
  379: "\u96F7\u5409\u65AF\u5947\u9C81",
  380: "\u62C9\u5E1D\u4E9A\u65AF",
  381: "\u62C9\u5E1D\u6B27\u65AF",
  382: "\u76D6\u6B27\u5361",
  383: "\u56FA\u62C9\u591A",
  384: "\u70C8\u7A7A\u5750",
  385: "\u57FA\u62C9\u7948",
  386: "\u4EE3\u6B27\u5947\u5E0C\u65AF",
  387: "\u8349\u82D7\u9F9F",
  388: "\u6811\u6797\u9F9F",
  389: "\u571F\u53F0\u9F9F",
  390: "\u5C0F\u706B\u7130\u7334",
  391: "\u731B\u706B\u7334",
  392: "\u70C8\u7130\u7334",
  393: "\u6CE2\u52A0\u66FC",
  394: "\u6CE2\u7687\u5B50",
  395: "\u5E1D\u738B\u62FF\u6CE2",
  396: "\u59C6\u514B\u513F",
  397: "\u59C6\u514B\u9E1F",
  398: "\u59C6\u514B\u9E70",
  399: "\u5927\u7259\u72F8",
  400: "\u5927\u5C3E\u72F8",
  401: "\u5706\u6CD5\u5E08",
  402: "\u97F3\u7BB1\u87C0",
  403: "\u5C0F\u732B\u602A",
  404: "\u52D2\u514B\u732B",
  405: "\u4F26\u7434\u732B",
  406: "\u542B\u7F9E\u82DE",
  407: "\u7F57\u4E1D\u96F7\u6735",
  408: "\u5934\u76D6\u9F99",
  409: "\u6218\u69CC\u9F99",
  410: "\u76FE\u7532\u9F99",
  411: "\u62A4\u57CE\u9F99",
  412: "\u7ED3\u8349\u513F",
  413: "\u7ED3\u8349\u8D35\u5987",
  414: "\u7EC5\u58EB\u86FE",
  415: "\u4E09\u871C\u8702",
  416: "\u8702\u5973\u738B",
  417: "\u5E15\u5947\u5229\u5179",
  418: "\u6CF3\u5708\u9F2C",
  419: "\u6D6E\u6F5C\u9F2C",
  420: "\u6A31\u82B1\u5B9D",
  421: "\u6A31\u82B1\u513F",
  422: "\u65E0\u58F3\u6D77\u5154",
  423: "\u6D77\u5154\u517D",
  424: "\u53CC\u5C3E\u602A\u624B",
  425: "\u98D8\u98D8\u7403",
  426: "\u968F\u98CE\u7403",
  427: "\u5377\u5377\u8033",
  428: "\u957F\u8033\u5154",
  429: "\u68A6\u5996\u9B54",
  430: "\u4E4C\u9E26\u5934\u5934",
  431: "\u9B45\u529B\u55B5",
  432: "\u4E1C\u65BD\u55B5",
  433: "\u94C3\u94DB\u54CD",
  434: "\u81ED\u9F2C\u5657",
  435: "\u5766\u514B\u81ED\u9F2C",
  436: "\u94DC\u955C\u602A",
  437: "\u9752\u94DC\u949F",
  438: "\u76C6\u624D\u602A",
  439: "\u9B54\u5C3C\u5C3C",
  440: "\u5C0F\u798F\u86CB",
  441: "\u8052\u566A\u9E1F",
  442: "\u82B1\u5CA9\u602A",
  443: "\u5706\u9646\u9CA8",
  444: "\u5C16\u7259\u9646\u9CA8",
  445: "\u70C8\u54AC\u9646\u9CA8",
  446: "\u5C0F\u5361\u6BD4\u517D",
  447: "\u5229\u6B27\u8DEF",
  448: "\u8DEF\u5361\u5229\u6B27",
  449: "\u6C99\u6CB3\u9A6C",
  450: "\u6CB3\u9A6C\u517D",
  451: "\u94B3\u5C3E\u874E",
  452: "\u9F99\u738B\u874E",
  453: "\u4E0D\u826F\u86D9",
  454: "\u6BD2\u9AB7\u86D9",
  455: "\u5C16\u7259\u7B3C",
  456: "\u8367\u5149\u9C7C",
  457: "\u9713\u8679\u9C7C",
  458: "\u5C0F\u7403\u98DE\u9C7C",
  459: "\u96EA\u7B20\u602A",
  460: "\u66B4\u96EA\u738B",
  461: "\u739B\u72C3\u62C9",
  462: "\u81EA\u7206\u78C1\u602A",
  463: "\u5927\u820C\u8214",
  464: "\u8D85\u7532\u72C2\u7280",
  465: "\u5DE8\u8513\u85E4",
  466: "\u7535\u51FB\u9B54\u517D",
  467: "\u9E2D\u5634\u708E\u517D",
  468: "\u6CE2\u514B\u57FA\u65AF",
  469: "\u8FDC\u53E4\u5DE8\u8713",
  470: "\u53F6\u4F0A\u5E03",
  471: "\u51B0\u4F0A\u5E03",
  472: "\u5929\u874E\u738B",
  473: "\u8C61\u7259\u732A",
  474: "\u591A\u8FB9\u517D\u4E59\u578B",
  475: "\u827E\u8DEF\u96F7\u6735",
  476: "\u5927\u671D\u5317\u9F3B",
  477: "\u9ED1\u591C\u9B54\u7075",
  478: "\u96EA\u5996\u5973",
  479: "\u6D1B\u6258\u59C6",
  480: "\u7531\u514B\u5E0C",
  481: "\u827E\u59C6\u5229\u591A",
  482: "\u4E9A\u514B\u8BFA\u59C6",
  483: "\u5E1D\u7259\u5362\u5361",
  484: "\u5E15\u8DEF\u5947\u4E9A",
  485: "\u5E2D\u591A\u84DD\u6069",
  486: "\u96F7\u5409\u5947\u5361\u65AF",
  487: "\u9A91\u62C9\u5E1D\u7EB3",
  488: "\u514B\u96F7\u8272\u5229\u4E9A",
  489: "\u970F\u6B27\u7EB3",
  490: "\u739B\u7EB3\u970F",
  491: "\u8FBE\u514B\u83B1\u4F0A",
  492: "\u8C22\u7C73",
  493: "\u963F\u5C14\u5B99\u65AF",
  494: "\u6BD4\u514B\u63D0\u5C3C",
  495: "\u85E4\u85E4\u86C7",
  496: "\u9752\u85E4\u86C7",
  497: "\u541B\u4E3B\u86C7",
  498: "\u6696\u6696\u732A",
  499: "\u7092\u7092\u732A",
  500: "\u708E\u6B66\u738B",
  501: "\u6C34\u6C34\u736D",
  502: "\u53CC\u5203\u4E38",
  503: "\u5927\u5251\u9B3C",
  504: "\u63A2\u63A2\u9F20",
  505: "\u6B65\u54E8\u9F20",
  506: "\u5C0F\u7EA6\u514B",
  507: "\u54C8\u7EA6\u514B",
  508: "\u957F\u6BDB\u72D7",
  509: "\u6252\u624B\u732B",
  510: "\u9177\u8C79",
  511: "\u82B1\u6930\u7334",
  512: "\u82B1\u6930\u733F",
  513: "\u7206\u9999\u7334",
  514: "\u7206\u9999\u733F",
  515: "\u51B7\u6C34\u7334",
  516: "\u51B7\u6C34\u733F",
  517: "\u98DF\u68A6\u68A6",
  518: "\u68A6\u68A6\u8680",
  519: "\u8C46\u8C46\u9E3D",
  520: "\u5495\u5495\u9E3D",
  521: "\u9AD8\u50B2\u96C9\u9E21",
  522: "\u6591\u6591\u9A6C",
  523: "\u96F7\u7535\u6591\u9A6C",
  524: "\u77F3\u4E38\u5B50",
  525: "\u5730\u5E54\u5CA9",
  526: "\u5E9E\u5CA9\u602A",
  527: "\u6EDA\u6EDA\u8759\u8760",
  528: "\u5FC3\u8759\u8760",
  529: "\u87BA\u9489\u5730\u9F20",
  530: "\u9F99\u5934\u5730\u9F20",
  531: "\u5DEE\u4E0D\u591A\u5A03\u5A03",
  532: "\u642C\u8FD0\u5C0F\u5320",
  533: "\u94C1\u9AA8\u571F\u4EBA",
  534: "\u4FEE\u5EFA\u8001\u5320",
  535: "\u5706\u874C\u86AA",
  536: "\u84DD\u87FE\u870D",
  537: "\u87FE\u870D\u738B",
  538: "\u6295\u6454\u9B3C",
  539: "\u6253\u51FB\u9B3C",
  540: "\u866B\u5B9D\u5305",
  541: "\u5B9D\u5305\u8327",
  542: "\u4FDD\u59C6\u866B",
  543: "\u767E\u8DB3\u8708\u86A3",
  544: "\u8F66\u8F6E\u7403",
  545: "\u8708\u86A3\u738B",
  546: "\u6728\u68C9\u7403",
  547: "\u98CE\u5996\u7CBE",
  548: "\u767E\u5408\u6839\u5A03\u5A03",
  549: "\u88D9\u513F\u5C0F\u59D0",
  550: "\u91CE\u86EE\u9C88\u9C7C",
  551: "\u9ED1\u773C\u9CC4",
  552: "\u6DF7\u6DF7\u9CC4",
  553: "\u6D41\u6C13\u9CC4",
  554: "\u706B\u7EA2\u4E0D\u5012\u7FC1",
  555: "\u8FBE\u6469\u72D2\u72D2",
  556: "\u6C99\u94C3\u4ED9\u4EBA\u638C",
  557: "\u77F3\u5C45\u87F9",
  558: "\u5CA9\u6BBF\u5C45\u87F9",
  559: "\u6ED1\u6ED1\u5C0F\u5B50",
  560: "\u5934\u5DFE\u6DF7\u6DF7",
  561: "\u8C61\u5F81\u9E1F",
  562: "\u54ED\u54ED\u9762\u5177",
  563: "\u8FED\u5931\u68FA",
  564: "\u539F\u76D6\u6D77\u9F9F",
  565: "\u808B\u9AA8\u6D77\u9F9F",
  566: "\u59CB\u7956\u5C0F\u9E1F",
  567: "\u59CB\u7956\u5927\u9E1F",
  568: "\u7834\u7834\u888B",
  569: "\u7070\u5C18\u5C71",
  570: "\u7D22\u7F57\u4E9A",
  571: "\u7D22\u7F57\u4E9A\u514B",
  572: "\u6CE1\u6CAB\u6817\u9F20",
  573: "\u5947\u8BFA\u6817\u9F20",
  574: "\u54E5\u5FB7\u5B9D\u5B9D",
  575: "\u54E5\u5FB7\u5C0F\u7AE5",
  576: "\u54E5\u5FB7\u5C0F\u59D0",
  577: "\u5355\u5375\u7EC6\u80DE\u7403",
  578: "\u53CC\u5375\u7EC6\u80DE\u7403",
  579: "\u4EBA\u9020\u7EC6\u80DE\u5375",
  580: "\u9E2D\u5B9D\u5B9D",
  581: "\u821E\u5929\u9E45",
  582: "\u8FF7\u4F60\u51B0",
  583: "\u591A\u591A\u51B0",
  584: "\u53CC\u500D\u591A\u591A\u51B0",
  585: "\u56DB\u5B63\u9E7F",
  586: "\u840C\u82BD\u9E7F",
  587: "\u7535\u98DE\u9F20",
  588: "\u76D6\u76D6\u866B",
  589: "\u9A91\u58EB\u8717\u725B",
  590: "\u54CE\u5440\u7403\u83C7",
  591: "\u8D25\u9732\u7403\u83C7",
  592: "\u8F7B\u98D8\u98D8",
  593: "\u80D6\u561F\u561F",
  594: "\u4FDD\u59C6\u66FC\u6CE2",
  595: "\u7535\u7535\u866B",
  596: "\u7535\u8718\u86DB",
  597: "\u79CD\u5B50\u94C1\u7403",
  598: "\u575A\u679C\u54D1\u94C3",
  599: "\u9F7F\u8F6E\u513F",
  600: "\u9F7F\u8F6E\u7EC4",
  601: "\u9F7F\u8F6E\u602A",
  602: "\u9EBB\u9EBB\u5C0F\u9C7C",
  603: "\u9EBB\u9EBB\u9CD7",
  604: "\u9EBB\u9EBB\u9CD7\u9C7C\u738B",
  605: "\u5C0F\u7070\u602A",
  606: "\u5927\u5B87\u602A",
  607: "\u70DB\u5149\u7075",
  608: "\u706F\u706B\u5E7D\u7075",
  609: "\u6C34\u6676\u706F\u706B\u7075",
  610: "\u7259\u7259",
  611: "\u65A7\u7259\u9F99",
  612: "\u53CC\u65A7\u6218\u9F99",
  613: "\u55B7\u568F\u718A",
  614: "\u51BB\u539F\u718A",
  615: "\u51E0\u4F55\u96EA\u82B1",
  616: "\u5C0F\u5634\u8717",
  617: "\u654F\u6377\u866B",
  618: "\u6CE5\u5DF4\u9C7C",
  619: "\u529F\u592B\u9F2C",
  620: "\u5E08\u7236\u9F2C",
  621: "\u8D64\u9762\u9F99",
  622: "\u6CE5\u5076\u5C0F\u4EBA",
  623: "\u6CE5\u5076\u5DE8\u4EBA",
  624: "\u9A79\u5200\u5C0F\u5175",
  625: "\u5288\u65A9\u53F8\u4EE4",
  626: "\u7206\u70B8\u5934\u6C34\u725B",
  627: "\u6BDB\u5934\u5C0F\u9E70",
  628: "\u52C7\u58EB\u96C4\u9E70",
  629: "\u79C3\u9E70\u4E2B\u5934",
  630: "\u79C3\u9E70\u5A1C",
  631: "\u7194\u8681\u517D",
  632: "\u94C1\u8681",
  633: "\u5355\u9996\u9F99",
  634: "\u53CC\u9996\u66B4\u9F99",
  635: "\u4E09\u9996\u6076\u9F99",
  636: "\u71C3\u70E7\u866B",
  637: "\u706B\u795E\u86FE",
  638: "\u52FE\u5E15\u8DEF\u7FC1",
  639: "\u4EE3\u62C9\u57FA\u7FC1",
  640: "\u6BD5\u529B\u5409\u7FC1",
  641: "\u9F99\u5377\u4E91",
  642: "\u96F7\u7535\u4E91",
  643: "\u83B1\u5E0C\u62C9\u59C6",
  644: "\u6377\u514B\u7F57\u59C6",
  645: "\u571F\u5730\u4E91",
  646: "\u914B\u96F7\u59C6",
  647: "\u51EF\u8DEF\u8FEA\u6B27",
  648: "\u7F8E\u6D1B\u8036\u5854",
  649: "\u76D6\u8BFA\u8D5B\u514B\u7279",
  650: "\u54C8\u529B\u6817",
  651: "\u80D6\u80D6\u54C8\u529B",
  652: "\u5E03\u91CC\u5361\u9686",
  653: "\u706B\u72D0\u72F8",
  654: "\u957F\u5C3E\u706B\u72D0",
  655: "\u5996\u706B\u7EA2\u72D0",
  656: "\u5471\u5471\u6CE1\u86D9",
  657: "\u5471\u5934\u86D9",
  658: "\u7532\u8D3A\u5FCD\u86D9",
  659: "\u6398\u6398\u5154",
  660: "\u6398\u5730\u5154",
  661: "\u5C0F\u7BAD\u96C0",
  662: "\u706B\u7BAD\u96C0",
  663: "\u70C8\u7BAD\u9E70",
  664: "\u7C89\u8776\u866B",
  665: "\u7C89\u8776\u86F9",
  666: "\u5F69\u7C89\u8776",
  667: "\u5C0F\u72EE\u72EE",
  668: "\u706B\u708E\u72EE",
  669: "\u82B1\u84D3\u84D3",
  670: "\u82B1\u53F6\u8482",
  671: "\u82B1\u6D01\u592B\u4EBA",
  672: "\u5750\u9A91\u5C0F\u7F8A",
  673: "\u5750\u9A91\u5C71\u7F8A",
  674: "\u987D\u76AE\u718A\u732B",
  675: "\u9738\u9053\u718A\u732B",
  676: "\u591A\u4E3D\u7C73\u4E9A",
  677: "\u5999\u55B5",
  678: "\u8D85\u80FD\u5999\u55B5",
  679: "\u72EC\u5251\u9798",
  680: "\u53CC\u5251\u9798",
  681: "\u575A\u76FE\u5251\u602A",
  682: "\u7C89\u9999\u9999",
  683: "\u82B3\u9999\u7CBE",
  684: "\u7EF5\u7EF5\u6CE1\u8299",
  685: "\u80D6\u751C\u59AE",
  686: "\u597D\u5566\u9C7F",
  687: "\u4E4C\u8D3C\u738B",
  688: "\u9F9F\u811A\u811A",
  689: "\u9F9F\u8DB3\u5DE8\u94E0",
  690: "\u5783\u5783\u85FB",
  691: "\u6BD2\u85FB\u9F99",
  692: "\u94C1\u81C2\u67AA\u867E",
  693: "\u94A2\u70AE\u81C2\u867E",
  694: "\u4F1E\u7535\u8725",
  695: "\u5149\u7535\u4F1E\u8725",
  696: "\u5B9D\u5B9D\u66B4\u9F99",
  697: "\u602A\u989A\u9F99",
  698: "\u51B0\u96EA\u9F99",
  699: "\u51B0\u96EA\u5DE8\u9F99",
  700: "\u4ED9\u5B50\u4F0A\u5E03",
  701: "\u6454\u89D2\u9E70\u4EBA",
  702: "\u549A\u549A\u9F20",
  703: "\u5C0F\u788E\u94BB",
  704: "\u9ECF\u9ECF\u5B9D",
  705: "\u9ECF\u7F8E\u513F",
  706: "\u9ECF\u7F8E\u9F99",
  707: "\u94A5\u5708\u513F",
  708: "\u5C0F\u6728\u7075",
  709: "\u673D\u6728\u5996",
  710: "\u5357\u74DC\u7CBE",
  711: "\u5357\u74DC\u602A\u4EBA",
  712: "\u51B0\u5B9D",
  713: "\u51B0\u5CA9\u602A",
  714: "\u55E1\u8760",
  715: "\u97F3\u6CE2\u9F99",
  716: "\u54F2\u5C14\u5C3C\u4E9A\u65AF",
  717: "\u4F0A\u88F4\u5C14\u5854\u5C14",
  718: "\u57FA\u683C\u5C14\u5FB7",
  719: "\u8482\u5B89\u5E0C",
  720: "\u80E1\u5E15",
  721: "\u6CE2\u5C14\u51EF\u5C3C\u6069",
  722: "\u6728\u6728\u67AD",
  723: "\u6295\u7FBD\u67AD",
  724: "\u72D9\u5C04\u6811\u67AD",
  725: "\u706B\u6591\u55B5",
  726: "\u708E\u70ED\u55B5",
  727: "\u70BD\u7130\u5486\u54EE\u864E",
  728: "\u7403\u7403\u6D77\u72EE",
  729: "\u82B1\u6F3E\u6D77\u72EE",
  730: "\u897F\u72EE\u6D77\u58EC",
  731: "\u5C0F\u7B03\u513F",
  732: "\u5587\u53ED\u5544\u9E1F",
  733: "\u94F3\u5634\u5927\u9E1F",
  734: "\u732B\u9F2C\u5C11",
  735: "\u732B\u9F2C\u63A2\u957F",
  736: "\u5F3A\u989A\u9E21\u6BCD\u866B",
  737: "\u866B\u7535\u5B9D",
  738: "\u9539\u519C\u70AE\u866B",
  739: "\u597D\u80DC\u87F9",
  740: "\u597D\u80DC\u6BDB\u87F9",
  741: "\u82B1\u821E\u9E1F",
  742: "\u840C\u867B",
  743: "\u8776\u7ED3\u840C\u867B",
  744: "\u5CA9\u72D7\u72D7",
  745: "\u9B03\u5CA9\u72FC\u4EBA",
  746: "\u5F31\u4E01\u9C7C",
  747: "\u597D\u574F\u661F",
  748: "\u8D85\u574F\u661F",
  749: "\u6CE5\u9A74\u4ED4",
  750: "\u91CD\u6CE5\u633D\u9A6C",
  751: "\u6EF4\u86DB",
  752: "\u6EF4\u86DB\u9738",
  753: "\u4F2A\u87B3\u8349",
  754: "\u5170\u87B3\u82B1",
  755: "\u7761\u7761\u83C7",
  756: "\u706F\u7F69\u591C\u83C7",
  757: "\u591C\u76D7\u706B\u8725",
  758: "\u7130\u540E\u8725",
  759: "\u7AE5\u5076\u718A",
  760: "\u7A7F\u7740\u718A",
  761: "\u751C\u7AF9\u7AF9",
  762: "\u751C\u821E\u59AE",
  763: "\u751C\u51B7\u7F8E\u540E",
  764: "\u82B1\u7597\u73AF\u73AF",
  765: "\u667A\u6325\u7329",
  766: "\u6295\u63B7\u7334",
  767: "\u80C6\u5C0F\u866B",
  768: "\u5177\u7532\u6B66\u8005",
  769: "\u6C99\u4E18\u5A03",
  770: "\u566C\u6C99\u5821\u7237",
  771: "\u62F3\u6D77\u53C2",
  772: "\u5C5E\u6027\uFF1A\u7A7A",
  773: "\u94F6\u4F34\u6218\u517D",
  774: "\u5C0F\u9668\u661F",
  775: "\u6811\u6795\u5C3E\u718A",
  776: "\u7206\u7130\u9F9F\u517D",
  777: "\u6258\u6208\u5FB7\u739B\u5C14",
  778: "\u8C1C\u62DF\u4E18",
  779: "\u78E8\u7259\u5F69\u76AE\u9C7C",
  780: "\u8001\u7FC1\u9F99",
  781: "\u7834\u7834\u8235\u8F6E",
  782: "\u5FC3\u9CDE\u5B9D",
  783: "\u9CDE\u7532\u9F99",
  784: "\u6756\u5C3E\u9CDE\u7532\u9F99",
  785: "\u5361\u749E\u30FB\u9E23\u9E23",
  786: "\u5361\u749E\u30FB\u8776\u8776",
  787: "\u5361\u749E\u30FB\u54DE\u54DE",
  788: "\u5361\u749E\u30FB\u9CCD\u9CCD",
  789: "\u79D1\u65AF\u83AB\u53E4",
  790: "\u79D1\u65AF\u83AB\u59C6",
  791: "\u7D22\u5C14\u8FE6\u96F7\u6B27",
  792: "\u9732\u5948\u96C5\u62C9",
  793: "\u865A\u543E\u4F0A\u5FB7",
  794: "\u7206\u808C\u868A",
  795: "\u8D39\u6D1B\u7F8E\u8782",
  796: "\u7535\u675F\u6728",
  797: "\u94C1\u706B\u8F89\u591C",
  798: "\u7EB8\u5FA1\u5251",
  799: "\u6076\u98DF\u5927\u738B",
  800: "\u5948\u514B\u6D1B\u5179\u739B",
  801: "\u739B\u673A\u96C5\u5A1C",
  802: "\u739B\u590F\u591A",
  803: "\u6BD2\u8D1D\u6BD4",
  804: "\u56DB\u989A\u9488\u9F99",
  805: "\u5792\u78CA\u77F3",
  806: "\u7830\u5934\u5C0F\u4E11",
  807: "\u6377\u62C9\u5965\u62C9",
  808: "\u7F8E\u5F55\u5766",
  809: "\u7F8E\u5F55\u6885\u5854",
  810: "\u6572\u97F3\u7334",
  811: "\u556A\u549A\u7334",
  812: "\u8F70\u64C2\u91D1\u521A\u7329",
  813: "\u708E\u5154\u513F",
  814: "\u817E\u8E74\u5C0F\u5C06",
  815: "\u95EA\u7130\u738B\u724C",
  816: "\u6CEA\u773C\u8725",
  817: "\u53D8\u6DA9\u8725",
  818: "\u5343\u9762\u907F\u5F79",
  819: "\u8D2A\u5FC3\u6817\u9F20",
  820: "\u85CF\u9971\u6817\u9F20",
  821: "\u7A1A\u5C71\u96C0",
  822: "\u84DD\u9E26",
  823: "\u94A2\u94E0\u9E26",
  824: "\u7D22\u4FA6\u866B",
  825: "\u5929\u7F69\u866B",
  826: "\u4EE5\u6B27\u8DEF\u666E",
  827: "\u72E1\u5C0F\u72D0",
  828: "\u733E\u5927\u72D0",
  829: "\u5E7C\u68C9\u68C9",
  830: "\u767D\u84EC\u84EC",
  831: "\u6BDB\u8FAB\u7F8A",
  832: "\u6BDB\u6BDB\u89D2\u7F8A",
  833: "\u54AC\u54AC\u9F9F",
  834: "\u66B4\u566C\u9F9F",
  835: "\u6765\u7535\u6C6A",
  836: "\u9010\u7535\u72AC",
  837: "\u5C0F\u70AD\u4ED4",
  838: "\u5927\u70AD\u8F66",
  839: "\u5DE8\u70AD\u5C71",
  840: "\u5543\u679C\u866B",
  841: "\u82F9\u88F9\u9F99",
  842: "\u4E30\u871C\u9F99",
  843: "\u6C99\u5305\u86C7",
  844: "\u6C99\u87BA\u87D2",
  845: "\u53E4\u6708\u9E1F",
  846: "\u523A\u68AD\u9C7C",
  847: "\u623D\u6597\u5C16\u68AD",
  848: "\u7535\u97F3\u5A74",
  849: "\u98A4\u5F26\u877E\u8788",
  850: "\u70E7\u706B\u86A3",
  851: "\u711A\u7130\u86A3",
  852: "\u62F3\u62F3\u86F8",
  853: "\u516B\u722A\u6B66\u5E08",
  854: "\u6765\u60B2\u8336",
  855: "\u6016\u601D\u58F6",
  856: "\u8FF7\u5E03\u8389\u59C6",
  857: "\u63D0\u5E03\u8389\u59C6",
  858: "\u5E03\u8389\u59C6\u6E29",
  859: "\u6363\u86CB\u5C0F\u5996",
  860: "\u8BC8\u552C\u9B54",
  861: "\u957F\u6BDB\u5DE8\u9B54",
  862: "\u5835\u62E6\u718A",
  863: "\u55B5\u5934\u76EE",
  864: "\u9B54\u7075\u73CA\u745A",
  865: "\u8471\u6E38\u5175",
  866: "\u8E0F\u51B0\u4EBA\u5076",
  867: "\u8FED\u5931\u677F",
  868: "\u5C0F\u4ED9\u5976",
  869: "\u971C\u5976\u4ED9",
  870: "\u5217\u9635\u5175",
  871: "\u556A\u5693\u6D77\u80C6",
  872: "\u96EA\u541E\u866B",
  873: "\u96EA\u7ED2\u86FE",
  874: "\u5DE8\u77F3\u4E01",
  875: "\u51B0\u780C\u9E45",
  876: "\u7231\u7BA1\u4F8D",
  877: "\u83AB\u9C81\u8D1D\u53EF",
  878: "\u94DC\u8C61",
  879: "\u5927\u738B\u94DC\u8C61",
  880: "\u96F7\u9E1F\u9F99",
  881: "\u96F7\u9E1F\u6D77\u517D",
  882: "\u9CC3\u9C7C\u9F99",
  883: "\u9CC3\u9C7C\u6D77\u517D",
  884: "\u94DD\u94A2\u9F99",
  885: "\u591A\u9F99\u6885\u897F\u4E9A",
  886: "\u591A\u9F99\u5947",
  887: "\u591A\u9F99\u5DF4\u9C81\u6258",
  888: "\u82CD\u54CD",
  889: "\u85CF\u739B\u7136\u7279",
  890: "\u65E0\u6781\u6C70\u90A3",
  891: "\u718A\u5F92\u5F1F",
  892: "\u6B66\u9053\u718A\u5E08",
  893: "\u8428\u622E\u5FB7",
  894: "\u96F7\u5409\u827E\u52D2\u5947",
  895: "\u96F7\u5409\u94CE\u62C9\u6208",
  896: "\u96EA\u66B4\u9A6C",
  897: "\u7075\u5E7D\u9A6C",
  898: "\u857E\u51A0\u738B",
  899: "\u8BE1\u89D2\u9E7F",
  900: "\u5288\u65A7\u87B3\u8782",
  901: "\u6708\u6708\u718A",
  902: "\u5E7D\u5C3E\u7384\u9C7C",
  903: "\u5927\u72C3\u62C9",
  904: "\u4E07\u9488\u9C7C",
  905: "\u7737\u604B\u4E91",
  906: "\u65B0\u53F6\u55B5",
  907: "\u8482\u857E\u55B5",
  908: "\u9B54\u5E7B\u5047\u9762\u55B5",
  909: "\u5446\u706B\u9CC4",
  910: "\u7099\u70EB\u9CC4",
  911: "\u9AA8\u7EB9\u5DE8\u58F0\u9CC4",
  912: "\u6DA6\u6C34\u9E2D",
  913: "\u6D8C\u8DC3\u9E2D",
  914: "\u72C2\u6B22\u6D6A\u821E\u9E2D",
  915: "\u7231\u5403\u8C5A",
  916: "\u98D8\u9999\u8C5A",
  917: "\u56E2\u73E0\u86DB",
  918: "\u64CD\u9677\u86DB",
  919: "\u8C46\u87CB\u87C0",
  920: "\u70C8\u817F\u8757",
  921: "\u5E03\u62E8",
  922: "\u5E03\u571F\u62E8",
  923: "\u5DF4\u5E03\u571F\u62E8",
  924: "\u4E00\u5BF9\u9F20",
  925: "\u4E00\u5BB6\u9F20",
  926: "\u72D7\u4ED4\u5305",
  927: "\u9EBB\u82B1\u72AC",
  928: "\u8FF7\u4F60\u8299",
  929: "\u5965\u5229\u7EBD",
  930: "\u5965\u5229\u74E6",
  931: "\u6012\u9E66\u54E5",
  932: "\u76D0\u77F3\u5B9D",
  933: "\u76D0\u77F3\u5792",
  934: "\u76D0\u77F3\u5DE8\u7075",
  935: "\u70AD\u5C0F\u4F8D",
  936: "\u7EA2\u83B2\u94E0\u9A91",
  937: "\u82CD\u708E\u5203\u9B3C",
  938: "\u5149\u86AA\u4ED4",
  939: "\u7535\u809A\u86D9",
  940: "\u7535\u6D77\u71D5",
  941: "\u5927\u7535\u6D77\u71D5",
  942: "\u5076\u53EB\u7352",
  943: "\u7352\u6559\u7236",
  944: "\u6ECB\u6C41\u9F39",
  945: "\u6D82\u6807\u5BA2",
  946: "\u7EB3\u566C\u8349",
  947: "\u6016\u7EB3\u566C\u8349",
  948: "\u539F\u91CE\u6C34\u6BCD",
  949: "\u9646\u5730\u6C34\u6BCD",
  950: "\u6BDB\u5D16\u87F9",
  951: "\u70ED\u8FA3\u5A03",
  952: "\u72E0\u8FA3\u6912",
  953: "\u866B\u6EDA\u6CE5",
  954: "\u866B\u7532\u5723",
  955: "\u98D8\u98D8\u96CF",
  956: "\u8D85\u80FD\u8273\u9E35",
  957: "\u5C0F\u953B\u5320",
  958: "\u5DE7\u953B\u5320",
  959: "\u5DE8\u953B\u5320",
  960: "\u6D77\u5730\u9F20",
  961: "\u4E09\u6D77\u5730\u9F20",
  962: "\u4E0B\u77F3\u9E1F",
  963: "\u6CE2\u666E\u6D77\u8C5A",
  964: "\u6D77\u8C5A\u4FA0",
  965: "\u5657\u9686\u9686",
  966: "\u666E\u9686\u9686\u59C6",
  967: "\u6469\u6258\u8725",
  968: "\u62D6\u62D6\u8693",
  969: "\u6676\u5149\u82BD",
  970: "\u6676\u5149\u82B1",
  971: "\u5893\u4ED4\u72D7",
  972: "\u5893\u626C\u72AC",
  973: "\u7E8F\u7EA2\u9E64",
  974: "\u8D70\u9CB8",
  975: "\u6D69\u5927\u9CB8",
  976: "\u8F7B\u8EAB\u9CD5",
  977: "\u5403\u543C\u9738",
  978: "\u7C73\u7ACB\u9F99",
  979: "\u5F03\u4E16\u7334",
  980: "\u571F\u738B",
  981: "\u5947\u9E92\u9E9F",
  982: "\u571F\u9F99\u8282\u8282",
  983: "\u4EC6\u5200\u5C06\u519B",
  984: "\u96C4\u4F1F\u7259",
  985: "\u543C\u53EB\u5C3E",
  986: "\u731B\u6076\u83C7",
  987: "\u632F\u7FFC\u53D1",
  988: "\u722C\u5730\u7FC5",
  989: "\u6C99\u94C1\u76AE",
  990: "\u94C1\u8F4D\u8FF9",
  991: "\u94C1\u5305\u88B1",
  992: "\u94C1\u81C2\u8180",
  993: "\u94C1\u8116\u9888",
  994: "\u94C1\u6BD2\u86FE",
  995: "\u94C1\u8346\u68D8",
  996: "\u51C9\u810A\u9F99",
  997: "\u51BB\u810A\u9F99",
  998: "\u621F\u810A\u9F99",
  999: "\u7D22\u8D22\u7075",
  1e3: "\u8D5B\u5BCC\u8C6A",
  1001: "\u53E4\u7B80\u8717",
  1002: "\u53E4\u5251\u8C79",
  1003: "\u53E4\u9F0E\u9E7F",
  1004: "\u53E4\u7389\u9C7C",
  1005: "\u8F70\u9E23\u6708",
  1006: "\u94C1\u6B66\u8005",
  1007: "\u6545\u52D2\u987F",
  1008: "\u5BC6\u52D2\u987F",
  1009: "\u6CE2\u8361\u6C34",
  1010: "\u94C1\u6591\u53F6",
  1011: "\u88F9\u871C\u866B",
  1012: "\u65AF\u9B54\u8336",
  1013: "\u6765\u60B2\u7C97\u8336",
  1014: "\u591F\u8D5E\u72D7",
  1015: "\u613F\u589E\u733F",
  1016: "\u5409\u96C9\u9E21",
  1017: "\u5384\u8BE1\u692A",
  1018: "\u94DD\u94A2\u6865\u9F99",
  1019: "\u871C\u96C6\u5927\u86C7",
  1020: "\u7834\u7A7A\u7130",
  1021: "\u731B\u96F7\u9F13",
  1022: "\u94C1\u78D0\u5CA9",
  1023: "\u94C1\u5934\u58F3",
  1024: "\u592A\u4E50\u5DF4\u6208\u65AF",
  1025: "\u6843\u6B79\u90CE"
};

// src/data/abilities_zh.ts
var ABILITY_ZH = {
  // ── 第一世代 ──
  stench: "\u81ED\u5473",
  drizzle: "\u9634\u96E8",
  "speed-boost": "\u52A0\u901F",
  "battle-armor": "\u6218\u6597\u76D4\u7532",
  sturdy: "\u7ED3\u5B9E",
  damp: "\u6E7F\u6DA6",
  limber: "\u67D4\u8F6F",
  "sand-veil": "\u6C99\u9690",
  static: "\u9759\u7535",
  "volt-absorb": "\u84C4\u7535",
  "water-absorb": "\u50A8\u6C34",
  oblivious: "\u8FDF\u949D",
  "cloud-nine": "\u6674\u6717",
  "compound-eyes": "\u590D\u773C",
  insomnia: "\u5931\u7720",
  "color-change": "\u53D8\u8272",
  immunity: "\u514D\u75AB",
  "flash-fire": "\u5F15\u706B",
  "shield-dust": "\u9CDE\u7C89",
  "own-tempo": "\u6211\u884C\u6211\u7D20",
  "suction-cups": "\u5438\u9644",
  intimidate: "\u5A01\u5413",
  "shadow-tag": "\u5F71\u5B50\u620F\u6CD5",
  "rough-skin": "\u7C97\u7CD9\u76AE\u80A4",
  "wonder-guard": "\u795E\u5947\u5B88\u62A4",
  levitate: "\u6F02\u6D6E",
  "effect-spore": "\u5B62\u5B50",
  synchronize: "\u540C\u6B65",
  "clear-body": "\u51C0\u4F53",
  "natural-cure": "\u81EA\u7136\u56DE\u590D",
  "lightning-rod": "\u907F\u96F7\u9488",
  "serene-grace": "\u5929\u6069",
  "swift-swim": "\u6E38\u6CF3",
  chlorophyll: "\u53F6\u7EFF\u7D20",
  illuminate: "\u7167\u4EAE",
  trace: "\u590D\u5236",
  "huge-power": "\u5927\u529B\u58EB",
  "poison-point": "\u6BD2\u9488",
  "inner-focus": "\u7CBE\u795E\u529B",
  "magma-armor": "\u7194\u5CA9\u94E0\u7532",
  "water-veil": "\u70ED\u6C34",
  "magnet-pull": "\u78C1\u529B",
  soundproof: "\u9694\u97F3",
  "rain-dish": "\u96E8\u76D8",
  "sand-stream": "\u626C\u6C99",
  pressure: "\u538B\u8FEB\u611F",
  "thick-fat": "\u539A\u8102\u80AA",
  "early-bird": "\u65E9\u8D77",
  "flame-body": "\u706B\u7130\u4E4B\u8EAF",
  "run-away": "\u9003\u8DD1",
  "keen-eye": "\u9510\u5229\u76EE\u5149",
  "hyper-cutter": "\u5229\u722A",
  pickup: "\u6361\u62FE",
  truant: "\u5077\u61D2",
  hustle: "\u6D3B\u529B",
  "cute-charm": "\u9B45\u529B",
  plus: "\u6B63\u7535",
  minus: "\u8D1F\u7535",
  forecast: "\u5929\u6C14\u9884\u62A5",
  "sticky-hold": "\u9ECF\u7740",
  "shed-skin": "\u8715\u76AE",
  guts: "\u52C7\u6562",
  "marvel-scale": "\u795E\u5947\u9CDE\u7247",
  "liquid-ooze": "\u6EB6\u89E3\u6DB2",
  overgrow: "\u8302\u76DB",
  blaze: "\u731B\u706B",
  torrent: "\u6FC0\u6D41",
  swarm: "\u866B\u4E4B\u9884\u611F",
  "rock-head": "\u77F3\u5934\u8111\u888B",
  drought: "\u5E72\u65F1",
  "arena-trap": "\u7ADE\u6280\u573A\u9677\u9631",
  "vital-spirit": "\u6D3B\u529B",
  "white-smoke": "\u767D\u70DF",
  "pure-power": "\u7EAF\u529B\u91CF",
  "shell-armor": "\u7532\u866B\u76D4\u7532",
  "air-lock": "\u6C14\u95F8",
  // ── 第四世代 ──
  "tangled-feet": "\u4E71\u4E03\u516B\u7CDF",
  "motor-drive": "\u52A8\u529B\u5F15\u64CE",
  rivalry: "\u5BF9\u7ACB",
  steadfast: "\u6BC5\u529B",
  "snow-cloak": "\u96EA\u9690",
  gluttony: "\u8D2A\u5403",
  "anger-point": "\u6124\u6012\u7A74\u4F4D",
  unburden: "\u65E0\u9632\u5B88",
  heatproof: "\u9694\u70ED",
  simple: "\u5355\u7EAF",
  "dry-skin": "\u5E72\u71E5\u76AE\u80A4",
  download: "\u4E0B\u8F7D",
  "iron-fist": "\u94C1\u62F3",
  "poison-heal": "\u6BD2\u7597",
  adaptability: "\u9002\u5E94\u529B",
  "skill-link": "\u8FDE\u9501",
  hydration: "\u52A0\u6E7F",
  "solar-power": "\u592A\u9633\u4E4B\u529B",
  "quick-feet": "\u75BE\u901F",
  normalize: "\u5F52\u4E00",
  sniper: "\u72D9\u51FB",
  "magic-guard": "\u9B54\u6CD5\u9632\u5B88",
  "no-guard": "\u65E0\u9632\u5B88",
  stall: "\u505C\u6EDE",
  technician: "\u6280\u672F\u9AD8\u624B",
  "leaf-guard": "\u53F6\u5B50\u9632\u5B88",
  klutz: "\u7B28\u624B\u7B28\u811A",
  "mold-breaker": "\u7834\u683C",
  "super-luck": "\u5E78\u8FD0",
  aftermath: "\u5F15\u7206",
  anticipation: "\u9884\u89C1",
  forewarn: "\u9884\u77E5",
  unaware: "\u65E0\u9632\u5907",
  "tinted-lens": "\u6709\u8272\u773C\u955C",
  filter: "\u6EE4\u5149",
  "slow-start": "\u6162\u542F\u52A8",
  scrappy: "\u52C7\u6562",
  "storm-drain": "\u5F15\u6C34",
  "ice-body": "\u51B0\u51BB\u4E4B\u8EAF",
  "solid-rock": "\u575A\u786C\u5CA9\u77F3",
  "snow-warning": "\u964D\u96EA",
  "honey-gather": "\u91C7\u871C",
  frisk: "\u63A2\u5BDF",
  reckless: "\u83BD\u649E",
  multitype: "\u591A\u5143\u7C7B\u578B",
  "flower-gift": "\u82B1\u4E4B\u793C",
  "bad-dreams": "\u5669\u68A6",
  pickpocket: "\u987A\u624B\u7275\u7F8A",
  "sheer-force": "\u5F3A\u884C",
  contrary: "\u53CD\u8F6C",
  unnerve: "\u7D27\u5F20\u611F",
  defiant: "\u6311\u8845",
  defeatist: "\u653E\u5F03",
  "cursed-body": "\u8BC5\u5492\u8EAB\u8EAF",
  healer: "\u6CBB\u6108",
  "friend-guard": "\u53CB\u60C5\u9632\u5B88",
  "weak-armor": "\u8F6F\u5F31",
  "heavy-metal": "\u91CD\u91D1\u5C5E",
  "light-metal": "\u8F7B\u91D1\u5C5E",
  multiscale: "\u591A\u91CD\u9CDE\u7247",
  "toxic-boost": "\u6BD2\u66B4\u8D70",
  "flare-boost": "\u706B\u66B4\u8D70",
  harvest: "\u6536\u83B7",
  telepathy: "\u5FC3\u7075\u611F\u5E94",
  moody: "\u60C5\u7EEA\u4E0D\u7A33",
  overcoat: "\u9632\u5C18",
  "poison-touch": "\u6BD2\u89E6\u624B",
  regenerator: "\u518D\u751F\u529B",
  "big-pecks": "\u5927\u5634",
  "sand-rush": "\u6C99\u6D41",
  "wonder-skin": "\u5947\u8FF9\u76AE\u80A4",
  analytic: "\u5206\u6790",
  illusion: "\u5E7B\u89C9",
  imposter: "\u53D8\u8EAB",
  infiltrator: "\u7A7F\u900F",
  mummy: "\u6728\u4E43\u4F0A",
  moxie: "\u9B44\u529B",
  justified: "\u6B63\u4E49\u4E4B\u5FC3",
  rattled: "\u53D7\u5230\u60CA\u5413",
  "magic-bounce": "\u9B54\u6CD5\u53CD\u5C04",
  "sap-sipper": "\u98DF\u8349",
  prankster: "\u6076\u4F5C\u5267\u4E4B\u5FC3",
  "sand-force": "\u6C99\u4E4B\u529B",
  "iron-barbs": "\u94C1\u523A",
  "zen-mode": "\u7985\u6A21\u5F0F",
  "victory-star": "\u80DC\u5229\u661F",
  turboblaze: "\u6DA1\u8F6E\u706B\u7130",
  teravolt: "\u5146\u4F0F\u7535\u51FB",
  "aroma-veil": "\u82B3\u9999\u9632\u5FA1",
  "flower-veil": "\u82B1\u4E4B\u5E37",
  "cheek-pouch": "\u988A\u56CA",
  protean: "\u81EA\u7531\u53D8\u5316",
  "fur-coat": "\u6BDB\u76AE\u94E0\u7532",
  magician: "\u9B54\u672F\u5E08",
  bulletproof: "\u9632\u5F39",
  competitive: "\u597D\u80DC",
  "strong-jaw": "\u5F3A\u58EE\u4E4B\u989A",
  refrigerate: "\u51B7\u85CF",
  "sweet-veil": "\u751C\u5E55",
  "stance-change": "\u59FF\u6001\u53D8\u5316",
  "gale-wings": "\u75BE\u98CE\u4E4B\u7FFC",
  "mega-launcher": "\u8D85\u7EA7\u53D1\u5C04\u5668",
  "grass-pelt": "\u9752\u8349\u4E4B\u76AE",
  symbiosis: "\u5171\u751F",
  "tough-claws": "\u786C\u722A",
  pixilate: "\u5996\u7CBE\u76AE\u80A4",
  gooey: "\u9ECF\u6ED1",
  aerilate: "\u98DE\u884C\u76AE\u80A4",
  "parental-bond": "\u4EB2\u5B50",
  "dark-aura": "\u9ED1\u6697\u5149\u73AF",
  "fairy-aura": "\u5996\u7CBE\u5149\u73AF",
  "aura-break": "\u6C14\u573A\u7834\u574F",
  "primordial-sea": "\u539F\u59CB\u4E4B\u6D77",
  "desolate-land": "\u8352\u6F20\u4E4B\u5730",
  "delta-stream": "\u5FB7\u5C14\u5854\u6C14\u6D41",
  stamina: "\u6301\u4E45",
  "wimp-out": "\u9000\u7F29",
  "emergency-exit": "\u7D27\u6025\u9000\u51FA",
  "water-compaction": "\u6C34\u6D41\u538B\u7F29",
  merciless: "\u51B7\u9177",
  "shields-down": "\u5C4F\u969C\u4E0B\u964D",
  stakeout: "\u57CB\u4F0F",
  "water-bubble": "\u6C34\u4E4B\u6C14\u6CE1",
  steelworker: "\u94A2\u94C1\u4E4B\u8EAF",
  berserk: "\u66B4\u8D70",
  "slush-rush": "\u96EA\u9A70",
  "long-reach": "\u8FDC\u9694",
  "liquid-voice": "\u6DB2\u58F0",
  triage: "\u5206\u8BCA",
  galvanize: "\u7535\u6C14\u5316",
  "surge-surfer": "\u51B2\u6D6A",
  schooling: "\u9C7C\u7FA4",
  disguise: "\u4F2A\u88C5",
  "battle-bond": "\u7275\u7ECA\u53D8\u8EAB",
  "power-construct": "\u529B\u91CF\u6784\u9020",
  corrosion: "\u8150\u8680",
  comatose: "\u6C89\u7761",
  "queenly-majesty": "\u5973\u738B\u6C14\u573A",
  "innards-out": "\u7FFB\u80A0",
  dancer: "\u821E\u8005",
  battery: "\u7535\u6C60",
  fluffy: "\u7ED2\u6BDB",
  dazzling: "\u70AB\u5149",
  "soul-heart": "\u7075\u9B42\u4E4B\u5FC3",
  "tangling-hair": "\u7EA0\u7ED3\u53D1\u4E1D",
  receiver: "\u63A5\u6536\u8005",
  "power-of-alchemy": "\u70BC\u91D1\u4E4B\u529B",
  "beast-boost": "\u91CE\u517D\u63D0\u5347",
  "rks-system": "RKS\u7CFB\u7EDF",
  "electric-surge": "\u7535\u6C14\u573A\u5730",
  "psychic-surge": "\u7CBE\u795E\u573A\u5730",
  "misty-surge": "\u8584\u96FE\u573A\u5730",
  "grassy-surge": "\u9752\u8349\u573A\u5730",
  "full-metal-body": "\u5168\u91D1\u5C5E\u8EAB\u8EAF",
  "shadow-shield": "\u6697\u5F71\u62A4\u76FE",
  "prism-armor": "\u68F1\u955C\u62A4\u7532",
  neuroforce: "\u795E\u7ECF\u5F3A\u5236",
  "intrepid-sword": "\u4E0D\u5C48\u4E4B\u5251",
  "dauntless-shield": "\u65E0\u754F\u4E4B\u76FE",
  libero: "\u81EA\u7531\u8005",
  "ball-fetch": "\u6361\u7403",
  "cotton-down": "\u68C9\u7D6E",
  "propeller-tail": "\u87BA\u65CB\u5C3E",
  "mirror-armor": "\u955C\u7532",
  "gulp-missile": "\u541E\u4E0B",
  stalwart: "\u575A\u5B9A",
  "steam-engine": "\u84B8\u6C7D\u673A",
  "punk-rock": "\u670B\u514B\u6447\u6EDA",
  "sand-spit": "\u5410\u6C99",
  "ice-scales": "\u51B0\u9CDE",
  ripen: "\u6210\u719F",
  "ice-face": "\u51B0\u8138",
  "power-spot": "\u80FD\u91CF\u70B9",
  mimicry: "\u6A21\u4EFF",
  "screen-cleaner": "\u6E05\u51C0\u4E4B\u5E55",
  "steely-spirit": "\u94A2\u94C1\u610F\u5FD7",
  "perish-body": "\u6D88\u4EA1\u4E4B\u8EAF",
  "wandering-spirit": "\u6E38\u9B42",
  "gorilla-tactics": "\u7329\u7329\u6218\u672F",
  "neutralizing-gas": "\u4E2D\u548C\u6C14\u4F53",
  "pastel-veil": "\u7C89\u5F69\u9632\u5FA1",
  "hunger-switch": "\u9965\u997F\u5F00\u5173",
  "quick-draw": "\u62D4\u67AA",
  "unseen-fist": "\u65E0\u5F62\u62F3",
  "curious-medicine": "\u5947\u5999\u836F\u7269",
  transistor: "\u6676\u4F53\u7BA1",
  "dragons-maw": "\u9F99\u989A",
  "chilling-neigh": "\u5BD2\u51B7\u5636\u9E23",
  "grim-neigh": "\u9634\u68EE\u5636\u9E23",
  "as-one-glastrier": "\u4E00\u5FC3\u540C\u4F53\uFF08\u96EA\u66B4\u9A6C\uFF09",
  "as-one-spectrier": "\u4E00\u5FC3\u540C\u4F53\uFF08\u7075\u5E7D\u9A6C\uFF09",
  "lingering-aroma": "\u4F59\u9999",
  "seed-sower": "\u64AD\u79CD",
  "thermal-exchange": "\u70ED\u4EA4\u6362",
  "anger-shell": "\u6124\u6012\u4E4B\u58F3",
  "purifying-salt": "\u51C0\u5316\u4E4B\u76D0",
  "well-baked-body": "\u7099\u70E4\u4E4B\u8EAF",
  "wind-rider": "\u4E58\u98CE",
  "guard-dog": "\u770B\u95E8\u72D7",
  "rocky-payload": "\u5CA9\u77F3\u8F7D\u8377",
  "wind-power": "\u98CE\u529B\u5F15\u64CE",
  "zero-to-hero": "\u4ECE\u96F6\u5230\u82F1\u96C4",
  commander: "\u6307\u6325",
  electromorphosis: "\u7535\u6D41\u53D8\u5316",
  protosynthesis: "\u539F\u59CB\u4E4B\u529B",
  "quark-drive": "\u5938\u514B\u9A71\u52A8",
  "good-as-gold": "\u56FA\u82E5\u91D1\u6C64",
  "vessel-of-ruin": "\u707E\u7978\u4E4B\u5668",
  "sword-of-ruin": "\u707E\u7978\u4E4B\u5251",
  "tablets-of-ruin": "\u707E\u7978\u4E4B\u677F",
  "beads-of-ruin": "\u707E\u7978\u4E4B\u73E0",
  "orichalcum-pulse": "\u5965\u5229\u54C8\u94A2\u8109\u51B2",
  "hadron-engine": "\u5F3A\u5B50\u5F15\u64CE",
  opportunist: "\u673A\u4F1A\u4E3B\u4E49\u8005",
  "cud-chew": "\u53CD\u520D",
  sharpness: "\u9510\u5229",
  "supreme-overlord": "\u81F3\u9AD8\u7EDF\u6CBB\u8005",
  costar: "\u642D\u6863",
  "toxic-debris": "\u6BD2\u6027\u788E\u7247",
  "armor-tail": "\u62A4\u7532\u5C3E",
  "earth-eater": "\u98DF\u571F",
  "mycelium-might": "\u83CC\u4E1D\u4E4B\u529B",
  "minds-eye": "\u5FC3\u773C",
  "supersweet-syrup": "\u8D85\u751C\u7CD6\u6D46",
  hospitality: "\u6B3E\u5F85",
  "toxic-chain": "\u6BD2\u6027\u9501\u94FE",
  "embody-aspect": "\u5316\u8EAB",
  "tera-shift": "\u592A\u6676\u8F6C\u53D8",
  "tera-shell": "\u592A\u6676\u7532\u58F3",
  "teraform-zero": "\u5F52\u96F6\u9886\u57DF",
  "poison-puppeteer": "\u6BD2\u5080\u5121",
  "piercing-drill": "\u7A7F\u523A\u94BB",
  dragonize: "\u9F99\u5316",
  "mega-sol": "\u8D85\u7EA7\u592A\u9633",
  // 部分隐藏特性别名兜底（PokeAPI 同名特性同时作为普通与隐藏出现时统一翻译）
  "cloud-nine ": "\u6674\u6717"
};

// src/data/pokemonAbilities.ts
var POKEMON_ABILITIES = {
  1: [{ slug: "overgrow", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  2: [{ slug: "overgrow", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  3: [{ slug: "overgrow", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  4: [{ slug: "blaze", isHidden: false }, { slug: "solar-power", isHidden: true }],
  5: [{ slug: "blaze", isHidden: false }, { slug: "solar-power", isHidden: true }],
  6: [{ slug: "blaze", isHidden: false }, { slug: "solar-power", isHidden: true }],
  7: [{ slug: "torrent", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  8: [{ slug: "torrent", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  9: [{ slug: "torrent", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  10: [{ slug: "shield-dust", isHidden: false }, { slug: "run-away", isHidden: true }],
  11: [{ slug: "shed-skin", isHidden: false }],
  12: [{ slug: "compound-eyes", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  13: [{ slug: "shield-dust", isHidden: false }, { slug: "run-away", isHidden: true }],
  14: [{ slug: "shed-skin", isHidden: false }],
  15: [{ slug: "swarm", isHidden: false }, { slug: "sniper", isHidden: true }],
  16: [{ slug: "keen-eye", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  17: [{ slug: "keen-eye", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  18: [{ slug: "keen-eye", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  19: [{ slug: "run-away", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "hustle", isHidden: true }],
  20: [{ slug: "run-away", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "hustle", isHidden: true }],
  21: [{ slug: "keen-eye", isHidden: false }, { slug: "sniper", isHidden: true }],
  22: [{ slug: "keen-eye", isHidden: false }, { slug: "sniper", isHidden: true }],
  23: [{ slug: "intimidate", isHidden: false }, { slug: "shed-skin", isHidden: false }, { slug: "unnerve", isHidden: true }],
  24: [{ slug: "intimidate", isHidden: false }, { slug: "shed-skin", isHidden: false }, { slug: "unnerve", isHidden: true }],
  25: [{ slug: "static", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  26: [{ slug: "static", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  27: [{ slug: "sand-veil", isHidden: false }, { slug: "sand-rush", isHidden: true }],
  28: [{ slug: "sand-veil", isHidden: false }, { slug: "sand-rush", isHidden: true }],
  29: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "hustle", isHidden: true }],
  30: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "hustle", isHidden: true }],
  31: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  32: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "hustle", isHidden: true }],
  33: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "hustle", isHidden: true }],
  34: [{ slug: "poison-point", isHidden: false }, { slug: "rivalry", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  35: [{ slug: "cute-charm", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  36: [{ slug: "cute-charm", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "unaware", isHidden: true }],
  37: [{ slug: "flash-fire", isHidden: false }, { slug: "drought", isHidden: true }],
  38: [{ slug: "flash-fire", isHidden: false }, { slug: "drought", isHidden: true }],
  39: [{ slug: "cute-charm", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  40: [{ slug: "cute-charm", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "frisk", isHidden: true }],
  41: [{ slug: "inner-focus", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  42: [{ slug: "inner-focus", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  43: [{ slug: "chlorophyll", isHidden: false }, { slug: "run-away", isHidden: true }],
  44: [{ slug: "chlorophyll", isHidden: false }, { slug: "stench", isHidden: true }],
  45: [{ slug: "chlorophyll", isHidden: false }, { slug: "effect-spore", isHidden: true }],
  46: [{ slug: "effect-spore", isHidden: false }, { slug: "dry-skin", isHidden: false }, { slug: "damp", isHidden: true }],
  47: [{ slug: "effect-spore", isHidden: false }, { slug: "dry-skin", isHidden: false }, { slug: "damp", isHidden: true }],
  48: [{ slug: "compound-eyes", isHidden: false }, { slug: "tinted-lens", isHidden: false }, { slug: "run-away", isHidden: true }],
  49: [{ slug: "shield-dust", isHidden: false }, { slug: "tinted-lens", isHidden: false }, { slug: "wonder-skin", isHidden: true }],
  50: [{ slug: "sand-veil", isHidden: false }, { slug: "arena-trap", isHidden: false }, { slug: "sand-force", isHidden: true }],
  51: [{ slug: "sand-veil", isHidden: false }, { slug: "arena-trap", isHidden: false }, { slug: "sand-force", isHidden: true }],
  52: [{ slug: "pickup", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "unnerve", isHidden: true }],
  53: [{ slug: "limber", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "unnerve", isHidden: true }],
  54: [{ slug: "damp", isHidden: false }, { slug: "cloud-nine", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  55: [{ slug: "damp", isHidden: false }, { slug: "cloud-nine", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  56: [{ slug: "vital-spirit", isHidden: false }, { slug: "anger-point", isHidden: false }, { slug: "defiant", isHidden: true }],
  57: [{ slug: "vital-spirit", isHidden: false }, { slug: "anger-point", isHidden: false }, { slug: "defiant", isHidden: true }],
  58: [{ slug: "intimidate", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "justified", isHidden: true }],
  59: [{ slug: "intimidate", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "justified", isHidden: true }],
  60: [{ slug: "water-absorb", isHidden: false }, { slug: "damp", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  61: [{ slug: "water-absorb", isHidden: false }, { slug: "damp", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  62: [{ slug: "water-absorb", isHidden: false }, { slug: "damp", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  63: [{ slug: "synchronize", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "magic-guard", isHidden: true }],
  64: [{ slug: "synchronize", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "magic-guard", isHidden: true }],
  65: [{ slug: "synchronize", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "magic-guard", isHidden: true }],
  66: [{ slug: "guts", isHidden: false }, { slug: "no-guard", isHidden: false }, { slug: "steadfast", isHidden: true }],
  67: [{ slug: "guts", isHidden: false }, { slug: "no-guard", isHidden: false }, { slug: "steadfast", isHidden: true }],
  68: [{ slug: "guts", isHidden: false }, { slug: "no-guard", isHidden: false }, { slug: "steadfast", isHidden: true }],
  69: [{ slug: "chlorophyll", isHidden: false }, { slug: "gluttony", isHidden: true }],
  70: [{ slug: "chlorophyll", isHidden: false }, { slug: "gluttony", isHidden: true }],
  71: [{ slug: "chlorophyll", isHidden: false }, { slug: "gluttony", isHidden: true }],
  72: [{ slug: "clear-body", isHidden: false }, { slug: "liquid-ooze", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  73: [{ slug: "clear-body", isHidden: false }, { slug: "liquid-ooze", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  74: [{ slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  75: [{ slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  76: [{ slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  77: [{ slug: "run-away", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: true }],
  78: [{ slug: "run-away", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: true }],
  79: [{ slug: "oblivious", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "regenerator", isHidden: true }],
  80: [{ slug: "oblivious", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "regenerator", isHidden: true }],
  81: [{ slug: "magnet-pull", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "analytic", isHidden: true }],
  82: [{ slug: "magnet-pull", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "analytic", isHidden: true }],
  83: [{ slug: "keen-eye", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "defiant", isHidden: true }],
  84: [{ slug: "run-away", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "tangled-feet", isHidden: true }],
  85: [{ slug: "run-away", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "tangled-feet", isHidden: true }],
  86: [{ slug: "thick-fat", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "ice-body", isHidden: true }],
  87: [{ slug: "thick-fat", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "ice-body", isHidden: true }],
  88: [{ slug: "stench", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "poison-touch", isHidden: true }],
  89: [{ slug: "stench", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "poison-touch", isHidden: true }],
  90: [{ slug: "shell-armor", isHidden: false }, { slug: "skill-link", isHidden: false }, { slug: "overcoat", isHidden: true }],
  91: [{ slug: "shell-armor", isHidden: false }, { slug: "skill-link", isHidden: false }, { slug: "overcoat", isHidden: true }],
  92: [{ slug: "levitate", isHidden: false }],
  93: [{ slug: "levitate", isHidden: false }],
  94: [{ slug: "cursed-body", isHidden: false }],
  95: [{ slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  96: [{ slug: "insomnia", isHidden: false }, { slug: "forewarn", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  97: [{ slug: "insomnia", isHidden: false }, { slug: "forewarn", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  98: [{ slug: "hyper-cutter", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  99: [{ slug: "hyper-cutter", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  100: [{ slug: "soundproof", isHidden: false }, { slug: "static", isHidden: false }, { slug: "aftermath", isHidden: true }],
  101: [{ slug: "soundproof", isHidden: false }, { slug: "static", isHidden: false }, { slug: "aftermath", isHidden: true }],
  102: [{ slug: "chlorophyll", isHidden: false }, { slug: "harvest", isHidden: true }],
  103: [{ slug: "chlorophyll", isHidden: false }, { slug: "harvest", isHidden: true }],
  104: [{ slug: "rock-head", isHidden: false }, { slug: "lightning-rod", isHidden: false }, { slug: "battle-armor", isHidden: true }],
  105: [{ slug: "rock-head", isHidden: false }, { slug: "lightning-rod", isHidden: false }, { slug: "battle-armor", isHidden: true }],
  106: [{ slug: "limber", isHidden: false }, { slug: "reckless", isHidden: false }, { slug: "unburden", isHidden: true }],
  107: [{ slug: "keen-eye", isHidden: false }, { slug: "iron-fist", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  108: [{ slug: "own-tempo", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "cloud-nine", isHidden: true }],
  109: [{ slug: "levitate", isHidden: false }, { slug: "neutralizing-gas", isHidden: false }, { slug: "stench", isHidden: true }],
  110: [{ slug: "levitate", isHidden: false }, { slug: "neutralizing-gas", isHidden: false }, { slug: "stench", isHidden: true }],
  111: [{ slug: "lightning-rod", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "reckless", isHidden: true }],
  112: [{ slug: "lightning-rod", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "reckless", isHidden: true }],
  113: [{ slug: "natural-cure", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "healer", isHidden: true }],
  114: [{ slug: "chlorophyll", isHidden: false }, { slug: "leaf-guard", isHidden: false }, { slug: "regenerator", isHidden: true }],
  115: [{ slug: "early-bird", isHidden: false }, { slug: "scrappy", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  116: [{ slug: "swift-swim", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "damp", isHidden: true }],
  117: [{ slug: "poison-point", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "damp", isHidden: true }],
  118: [{ slug: "swift-swim", isHidden: false }, { slug: "water-veil", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  119: [{ slug: "swift-swim", isHidden: false }, { slug: "water-veil", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  120: [{ slug: "illuminate", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "analytic", isHidden: true }],
  121: [{ slug: "illuminate", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "analytic", isHidden: true }],
  122: [{ slug: "soundproof", isHidden: false }, { slug: "filter", isHidden: false }, { slug: "technician", isHidden: true }],
  123: [{ slug: "swarm", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "steadfast", isHidden: true }],
  124: [{ slug: "oblivious", isHidden: false }, { slug: "forewarn", isHidden: false }, { slug: "dry-skin", isHidden: true }],
  125: [{ slug: "static", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  126: [{ slug: "flame-body", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  127: [{ slug: "hyper-cutter", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "moxie", isHidden: true }],
  128: [{ slug: "intimidate", isHidden: false }, { slug: "anger-point", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  129: [{ slug: "swift-swim", isHidden: false }, { slug: "rattled", isHidden: true }],
  130: [{ slug: "intimidate", isHidden: false }, { slug: "moxie", isHidden: true }],
  131: [{ slug: "water-absorb", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "hydration", isHidden: true }],
  132: [{ slug: "limber", isHidden: false }, { slug: "imposter", isHidden: true }],
  133: [{ slug: "run-away", isHidden: false }, { slug: "adaptability", isHidden: false }, { slug: "anticipation", isHidden: true }],
  134: [{ slug: "water-absorb", isHidden: false }, { slug: "hydration", isHidden: true }],
  135: [{ slug: "volt-absorb", isHidden: false }, { slug: "quick-feet", isHidden: true }],
  136: [{ slug: "flash-fire", isHidden: false }, { slug: "guts", isHidden: true }],
  137: [{ slug: "trace", isHidden: false }, { slug: "download", isHidden: false }, { slug: "analytic", isHidden: true }],
  138: [{ slug: "swift-swim", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  139: [{ slug: "swift-swim", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  140: [{ slug: "swift-swim", isHidden: false }, { slug: "battle-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  141: [{ slug: "swift-swim", isHidden: false }, { slug: "battle-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  142: [{ slug: "rock-head", isHidden: false }, { slug: "pressure", isHidden: false }, { slug: "unnerve", isHidden: true }],
  143: [{ slug: "immunity", isHidden: false }, { slug: "thick-fat", isHidden: false }, { slug: "gluttony", isHidden: true }],
  144: [{ slug: "pressure", isHidden: false }, { slug: "snow-cloak", isHidden: true }],
  145: [{ slug: "pressure", isHidden: false }, { slug: "static", isHidden: true }],
  146: [{ slug: "pressure", isHidden: false }, { slug: "flame-body", isHidden: true }],
  147: [{ slug: "shed-skin", isHidden: false }, { slug: "marvel-scale", isHidden: true }],
  148: [{ slug: "shed-skin", isHidden: false }, { slug: "marvel-scale", isHidden: true }],
  149: [{ slug: "inner-focus", isHidden: false }, { slug: "multiscale", isHidden: true }],
  150: [{ slug: "pressure", isHidden: false }, { slug: "unnerve", isHidden: true }],
  151: [{ slug: "synchronize", isHidden: false }],
  152: [{ slug: "overgrow", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  153: [{ slug: "overgrow", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  154: [{ slug: "overgrow", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  155: [{ slug: "blaze", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  156: [{ slug: "blaze", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  157: [{ slug: "blaze", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  158: [{ slug: "torrent", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  159: [{ slug: "torrent", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  160: [{ slug: "torrent", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  161: [{ slug: "run-away", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "frisk", isHidden: true }],
  162: [{ slug: "run-away", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "frisk", isHidden: true }],
  163: [{ slug: "insomnia", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  164: [{ slug: "insomnia", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  165: [{ slug: "swarm", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "rattled", isHidden: true }],
  166: [{ slug: "swarm", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  167: [{ slug: "swarm", isHidden: false }, { slug: "insomnia", isHidden: false }, { slug: "sniper", isHidden: true }],
  168: [{ slug: "swarm", isHidden: false }, { slug: "insomnia", isHidden: false }, { slug: "sniper", isHidden: true }],
  169: [{ slug: "inner-focus", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  170: [{ slug: "volt-absorb", isHidden: false }, { slug: "illuminate", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  171: [{ slug: "volt-absorb", isHidden: false }, { slug: "illuminate", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  172: [{ slug: "static", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  173: [{ slug: "cute-charm", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  174: [{ slug: "cute-charm", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  175: [{ slug: "hustle", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "super-luck", isHidden: true }],
  176: [{ slug: "hustle", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "super-luck", isHidden: true }],
  177: [{ slug: "synchronize", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  178: [{ slug: "synchronize", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  179: [{ slug: "static", isHidden: false }, { slug: "plus", isHidden: true }],
  180: [{ slug: "static", isHidden: false }, { slug: "plus", isHidden: true }],
  181: [{ slug: "static", isHidden: false }, { slug: "plus", isHidden: true }],
  182: [{ slug: "chlorophyll", isHidden: false }, { slug: "healer", isHidden: true }],
  183: [{ slug: "thick-fat", isHidden: false }, { slug: "huge-power", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  184: [{ slug: "thick-fat", isHidden: false }, { slug: "huge-power", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  185: [{ slug: "sturdy", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "rattled", isHidden: true }],
  186: [{ slug: "water-absorb", isHidden: false }, { slug: "damp", isHidden: false }, { slug: "drizzle", isHidden: true }],
  187: [{ slug: "chlorophyll", isHidden: false }, { slug: "leaf-guard", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  188: [{ slug: "chlorophyll", isHidden: false }, { slug: "leaf-guard", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  189: [{ slug: "chlorophyll", isHidden: false }, { slug: "leaf-guard", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  190: [{ slug: "run-away", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "skill-link", isHidden: true }],
  191: [{ slug: "chlorophyll", isHidden: false }, { slug: "solar-power", isHidden: false }, { slug: "early-bird", isHidden: true }],
  192: [{ slug: "chlorophyll", isHidden: false }, { slug: "solar-power", isHidden: false }, { slug: "early-bird", isHidden: true }],
  193: [{ slug: "speed-boost", isHidden: false }, { slug: "compound-eyes", isHidden: false }, { slug: "frisk", isHidden: true }],
  194: [{ slug: "damp", isHidden: false }, { slug: "water-absorb", isHidden: false }, { slug: "unaware", isHidden: true }],
  195: [{ slug: "damp", isHidden: false }, { slug: "water-absorb", isHidden: false }, { slug: "unaware", isHidden: true }],
  196: [{ slug: "synchronize", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  197: [{ slug: "synchronize", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  198: [{ slug: "insomnia", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "prankster", isHidden: true }],
  199: [{ slug: "oblivious", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "regenerator", isHidden: true }],
  200: [{ slug: "levitate", isHidden: false }],
  201: [{ slug: "levitate", isHidden: false }],
  202: [{ slug: "shadow-tag", isHidden: false }, { slug: "telepathy", isHidden: true }],
  203: [{ slug: "inner-focus", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  204: [{ slug: "sturdy", isHidden: false }, { slug: "overcoat", isHidden: true }],
  205: [{ slug: "sturdy", isHidden: false }, { slug: "overcoat", isHidden: true }],
  206: [{ slug: "serene-grace", isHidden: false }, { slug: "run-away", isHidden: false }, { slug: "rattled", isHidden: true }],
  207: [{ slug: "hyper-cutter", isHidden: false }, { slug: "sand-veil", isHidden: false }, { slug: "immunity", isHidden: true }],
  208: [{ slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  209: [{ slug: "intimidate", isHidden: false }, { slug: "run-away", isHidden: false }, { slug: "rattled", isHidden: true }],
  210: [{ slug: "intimidate", isHidden: false }, { slug: "quick-feet", isHidden: false }, { slug: "rattled", isHidden: true }],
  211: [{ slug: "poison-point", isHidden: false }, { slug: "swift-swim", isHidden: false }, { slug: "intimidate", isHidden: true }],
  212: [{ slug: "swarm", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "light-metal", isHidden: true }],
  213: [{ slug: "sturdy", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "contrary", isHidden: true }],
  214: [{ slug: "swarm", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "moxie", isHidden: true }],
  215: [{ slug: "inner-focus", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  216: [{ slug: "pickup", isHidden: false }, { slug: "quick-feet", isHidden: false }, { slug: "honey-gather", isHidden: true }],
  217: [{ slug: "guts", isHidden: false }, { slug: "quick-feet", isHidden: false }, { slug: "unnerve", isHidden: true }],
  218: [{ slug: "magma-armor", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  219: [{ slug: "magma-armor", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  220: [{ slug: "oblivious", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  221: [{ slug: "oblivious", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  222: [{ slug: "hustle", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "regenerator", isHidden: true }],
  223: [{ slug: "hustle", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "moody", isHidden: true }],
  224: [{ slug: "suction-cups", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "moody", isHidden: true }],
  225: [{ slug: "vital-spirit", isHidden: false }, { slug: "hustle", isHidden: false }, { slug: "insomnia", isHidden: true }],
  226: [{ slug: "swift-swim", isHidden: false }, { slug: "water-absorb", isHidden: false }, { slug: "water-veil", isHidden: true }],
  227: [{ slug: "keen-eye", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  228: [{ slug: "early-bird", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "unnerve", isHidden: true }],
  229: [{ slug: "early-bird", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "unnerve", isHidden: true }],
  230: [{ slug: "swift-swim", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "damp", isHidden: true }],
  231: [{ slug: "pickup", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  232: [{ slug: "sturdy", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  233: [{ slug: "trace", isHidden: false }, { slug: "download", isHidden: false }, { slug: "analytic", isHidden: true }],
  234: [{ slug: "intimidate", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  235: [{ slug: "own-tempo", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "moody", isHidden: true }],
  236: [{ slug: "guts", isHidden: false }, { slug: "steadfast", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  237: [{ slug: "intimidate", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "steadfast", isHidden: true }],
  238: [{ slug: "oblivious", isHidden: false }, { slug: "forewarn", isHidden: false }, { slug: "hydration", isHidden: true }],
  239: [{ slug: "static", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  240: [{ slug: "flame-body", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  241: [{ slug: "thick-fat", isHidden: false }, { slug: "scrappy", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  242: [{ slug: "natural-cure", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "healer", isHidden: true }],
  243: [{ slug: "pressure", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  244: [{ slug: "pressure", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  245: [{ slug: "pressure", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  246: [{ slug: "guts", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  247: [{ slug: "shed-skin", isHidden: false }],
  248: [{ slug: "sand-stream", isHidden: false }, { slug: "unnerve", isHidden: true }],
  249: [{ slug: "pressure", isHidden: false }, { slug: "multiscale", isHidden: true }],
  250: [{ slug: "pressure", isHidden: false }, { slug: "regenerator", isHidden: true }],
  251: [{ slug: "natural-cure", isHidden: false }],
  252: [{ slug: "overgrow", isHidden: false }, { slug: "unburden", isHidden: true }],
  253: [{ slug: "overgrow", isHidden: false }, { slug: "unburden", isHidden: true }],
  254: [{ slug: "overgrow", isHidden: false }, { slug: "unburden", isHidden: true }],
  255: [{ slug: "blaze", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  256: [{ slug: "blaze", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  257: [{ slug: "blaze", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  258: [{ slug: "torrent", isHidden: false }, { slug: "damp", isHidden: true }],
  259: [{ slug: "torrent", isHidden: false }, { slug: "damp", isHidden: true }],
  260: [{ slug: "torrent", isHidden: false }, { slug: "damp", isHidden: true }],
  261: [{ slug: "run-away", isHidden: false }, { slug: "quick-feet", isHidden: false }, { slug: "rattled", isHidden: true }],
  262: [{ slug: "intimidate", isHidden: false }, { slug: "quick-feet", isHidden: false }, { slug: "moxie", isHidden: true }],
  263: [{ slug: "pickup", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "quick-feet", isHidden: true }],
  264: [{ slug: "pickup", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "quick-feet", isHidden: true }],
  265: [{ slug: "shield-dust", isHidden: false }, { slug: "run-away", isHidden: true }],
  266: [{ slug: "shed-skin", isHidden: false }],
  267: [{ slug: "swarm", isHidden: false }, { slug: "rivalry", isHidden: true }],
  268: [{ slug: "shed-skin", isHidden: false }],
  269: [{ slug: "shield-dust", isHidden: false }, { slug: "compound-eyes", isHidden: true }],
  270: [{ slug: "swift-swim", isHidden: false }, { slug: "rain-dish", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  271: [{ slug: "swift-swim", isHidden: false }, { slug: "rain-dish", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  272: [{ slug: "swift-swim", isHidden: false }, { slug: "rain-dish", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  273: [{ slug: "chlorophyll", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  274: [{ slug: "chlorophyll", isHidden: false }, { slug: "early-bird", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  275: [{ slug: "chlorophyll", isHidden: false }, { slug: "wind-rider", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  276: [{ slug: "guts", isHidden: false }, { slug: "scrappy", isHidden: true }],
  277: [{ slug: "guts", isHidden: false }, { slug: "scrappy", isHidden: true }],
  278: [{ slug: "keen-eye", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  279: [{ slug: "keen-eye", isHidden: false }, { slug: "drizzle", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  280: [{ slug: "synchronize", isHidden: false }, { slug: "trace", isHidden: false }, { slug: "telepathy", isHidden: true }],
  281: [{ slug: "synchronize", isHidden: false }, { slug: "trace", isHidden: false }, { slug: "telepathy", isHidden: true }],
  282: [{ slug: "synchronize", isHidden: false }, { slug: "trace", isHidden: false }, { slug: "telepathy", isHidden: true }],
  283: [{ slug: "swift-swim", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  284: [{ slug: "intimidate", isHidden: false }, { slug: "unnerve", isHidden: true }],
  285: [{ slug: "effect-spore", isHidden: false }, { slug: "poison-heal", isHidden: false }, { slug: "quick-feet", isHidden: true }],
  286: [{ slug: "effect-spore", isHidden: false }, { slug: "poison-heal", isHidden: false }, { slug: "technician", isHidden: true }],
  287: [{ slug: "truant", isHidden: false }],
  288: [{ slug: "vital-spirit", isHidden: false }],
  289: [{ slug: "truant", isHidden: false }],
  290: [{ slug: "compound-eyes", isHidden: false }, { slug: "run-away", isHidden: true }],
  291: [{ slug: "speed-boost", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  292: [{ slug: "wonder-guard", isHidden: false }],
  293: [{ slug: "soundproof", isHidden: false }, { slug: "rattled", isHidden: true }],
  294: [{ slug: "soundproof", isHidden: false }, { slug: "scrappy", isHidden: true }],
  295: [{ slug: "soundproof", isHidden: false }, { slug: "scrappy", isHidden: true }],
  296: [{ slug: "thick-fat", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  297: [{ slug: "thick-fat", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  298: [{ slug: "thick-fat", isHidden: false }, { slug: "huge-power", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  299: [{ slug: "sturdy", isHidden: false }, { slug: "magnet-pull", isHidden: false }, { slug: "sand-force", isHidden: true }],
  300: [{ slug: "cute-charm", isHidden: false }, { slug: "normalize", isHidden: false }, { slug: "wonder-skin", isHidden: true }],
  301: [{ slug: "cute-charm", isHidden: false }, { slug: "normalize", isHidden: false }, { slug: "wonder-skin", isHidden: true }],
  302: [{ slug: "keen-eye", isHidden: false }, { slug: "stall", isHidden: false }, { slug: "prankster", isHidden: true }],
  303: [{ slug: "hyper-cutter", isHidden: false }, { slug: "intimidate", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  304: [{ slug: "sturdy", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  305: [{ slug: "sturdy", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  306: [{ slug: "sturdy", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  307: [{ slug: "pure-power", isHidden: false }, { slug: "telepathy", isHidden: true }],
  308: [{ slug: "pure-power", isHidden: false }, { slug: "telepathy", isHidden: true }],
  309: [{ slug: "static", isHidden: false }, { slug: "lightning-rod", isHidden: false }, { slug: "minus", isHidden: true }],
  310: [{ slug: "static", isHidden: false }, { slug: "lightning-rod", isHidden: false }, { slug: "minus", isHidden: true }],
  311: [{ slug: "plus", isHidden: false }, { slug: "lightning-rod", isHidden: true }],
  312: [{ slug: "minus", isHidden: false }, { slug: "volt-absorb", isHidden: true }],
  313: [{ slug: "illuminate", isHidden: false }, { slug: "swarm", isHidden: false }, { slug: "prankster", isHidden: true }],
  314: [{ slug: "oblivious", isHidden: false }, { slug: "tinted-lens", isHidden: false }, { slug: "prankster", isHidden: true }],
  315: [{ slug: "natural-cure", isHidden: false }, { slug: "poison-point", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  316: [{ slug: "liquid-ooze", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "gluttony", isHidden: true }],
  317: [{ slug: "liquid-ooze", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "gluttony", isHidden: true }],
  318: [{ slug: "rough-skin", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  319: [{ slug: "rough-skin", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  320: [{ slug: "water-veil", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "pressure", isHidden: true }],
  321: [{ slug: "water-veil", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "pressure", isHidden: true }],
  322: [{ slug: "oblivious", isHidden: false }, { slug: "simple", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  323: [{ slug: "magma-armor", isHidden: false }, { slug: "solid-rock", isHidden: false }, { slug: "anger-point", isHidden: true }],
  324: [{ slug: "white-smoke", isHidden: false }, { slug: "drought", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  325: [{ slug: "thick-fat", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "gluttony", isHidden: true }],
  326: [{ slug: "thick-fat", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "gluttony", isHidden: true }],
  327: [{ slug: "own-tempo", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "contrary", isHidden: true }],
  328: [{ slug: "hyper-cutter", isHidden: false }, { slug: "arena-trap", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  329: [{ slug: "levitate", isHidden: false }],
  330: [{ slug: "levitate", isHidden: false }],
  331: [{ slug: "sand-veil", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  332: [{ slug: "sand-veil", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  333: [{ slug: "natural-cure", isHidden: false }, { slug: "cloud-nine", isHidden: true }],
  334: [{ slug: "natural-cure", isHidden: false }, { slug: "cloud-nine", isHidden: true }],
  335: [{ slug: "immunity", isHidden: false }, { slug: "toxic-boost", isHidden: true }],
  336: [{ slug: "shed-skin", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  337: [{ slug: "levitate", isHidden: false }],
  338: [{ slug: "levitate", isHidden: false }],
  339: [{ slug: "oblivious", isHidden: false }, { slug: "anticipation", isHidden: false }, { slug: "hydration", isHidden: true }],
  340: [{ slug: "oblivious", isHidden: false }, { slug: "anticipation", isHidden: false }, { slug: "hydration", isHidden: true }],
  341: [{ slug: "hyper-cutter", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "adaptability", isHidden: true }],
  342: [{ slug: "hyper-cutter", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "adaptability", isHidden: true }],
  343: [{ slug: "levitate", isHidden: false }],
  344: [{ slug: "levitate", isHidden: false }],
  345: [{ slug: "suction-cups", isHidden: false }, { slug: "storm-drain", isHidden: true }],
  346: [{ slug: "suction-cups", isHidden: false }, { slug: "storm-drain", isHidden: true }],
  347: [{ slug: "battle-armor", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  348: [{ slug: "battle-armor", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  349: [{ slug: "swift-swim", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "adaptability", isHidden: true }],
  350: [{ slug: "marvel-scale", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "cute-charm", isHidden: true }],
  351: [{ slug: "forecast", isHidden: false }],
  352: [{ slug: "color-change", isHidden: false }, { slug: "protean", isHidden: true }],
  353: [{ slug: "insomnia", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  354: [{ slug: "insomnia", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  355: [{ slug: "levitate", isHidden: false }, { slug: "frisk", isHidden: true }],
  356: [{ slug: "pressure", isHidden: false }, { slug: "frisk", isHidden: true }],
  357: [{ slug: "chlorophyll", isHidden: false }, { slug: "solar-power", isHidden: false }, { slug: "harvest", isHidden: true }],
  358: [{ slug: "levitate", isHidden: false }],
  359: [{ slug: "pressure", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "justified", isHidden: true }],
  360: [{ slug: "shadow-tag", isHidden: false }, { slug: "telepathy", isHidden: true }],
  361: [{ slug: "inner-focus", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "moody", isHidden: true }],
  362: [{ slug: "inner-focus", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "moody", isHidden: true }],
  363: [{ slug: "thick-fat", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "oblivious", isHidden: true }],
  364: [{ slug: "thick-fat", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "oblivious", isHidden: true }],
  365: [{ slug: "thick-fat", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "oblivious", isHidden: true }],
  366: [{ slug: "shell-armor", isHidden: false }, { slug: "rattled", isHidden: true }],
  367: [{ slug: "swift-swim", isHidden: false }, { slug: "water-veil", isHidden: true }],
  368: [{ slug: "swift-swim", isHidden: false }, { slug: "hydration", isHidden: true }],
  369: [{ slug: "swift-swim", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "sturdy", isHidden: true }],
  370: [{ slug: "swift-swim", isHidden: false }, { slug: "hydration", isHidden: true }],
  371: [{ slug: "rock-head", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  372: [{ slug: "rock-head", isHidden: false }, { slug: "overcoat", isHidden: true }],
  373: [{ slug: "intimidate", isHidden: false }, { slug: "moxie", isHidden: true }],
  374: [{ slug: "clear-body", isHidden: false }, { slug: "light-metal", isHidden: true }],
  375: [{ slug: "clear-body", isHidden: false }, { slug: "light-metal", isHidden: true }],
  376: [{ slug: "clear-body", isHidden: false }, { slug: "light-metal", isHidden: true }],
  377: [{ slug: "clear-body", isHidden: false }, { slug: "sturdy", isHidden: true }],
  378: [{ slug: "clear-body", isHidden: false }, { slug: "ice-body", isHidden: true }],
  379: [{ slug: "clear-body", isHidden: false }, { slug: "light-metal", isHidden: true }],
  380: [{ slug: "levitate", isHidden: false }],
  381: [{ slug: "levitate", isHidden: false }],
  382: [{ slug: "drizzle", isHidden: false }],
  383: [{ slug: "drought", isHidden: false }],
  384: [{ slug: "air-lock", isHidden: false }],
  385: [{ slug: "serene-grace", isHidden: false }],
  386: [{ slug: "pressure", isHidden: false }],
  387: [{ slug: "overgrow", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  388: [{ slug: "overgrow", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  389: [{ slug: "overgrow", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  390: [{ slug: "blaze", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  391: [{ slug: "blaze", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  392: [{ slug: "blaze", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  393: [{ slug: "torrent", isHidden: false }, { slug: "competitive", isHidden: true }],
  394: [{ slug: "torrent", isHidden: false }, { slug: "competitive", isHidden: true }],
  395: [{ slug: "torrent", isHidden: false }, { slug: "competitive", isHidden: true }],
  396: [{ slug: "keen-eye", isHidden: false }, { slug: "reckless", isHidden: true }],
  397: [{ slug: "intimidate", isHidden: false }, { slug: "reckless", isHidden: true }],
  398: [{ slug: "intimidate", isHidden: false }, { slug: "reckless", isHidden: true }],
  399: [{ slug: "simple", isHidden: false }, { slug: "unaware", isHidden: false }, { slug: "moody", isHidden: true }],
  400: [{ slug: "simple", isHidden: false }, { slug: "unaware", isHidden: false }, { slug: "moody", isHidden: true }],
  401: [{ slug: "shed-skin", isHidden: false }, { slug: "run-away", isHidden: true }],
  402: [{ slug: "swarm", isHidden: false }, { slug: "technician", isHidden: true }],
  403: [{ slug: "rivalry", isHidden: false }, { slug: "intimidate", isHidden: false }, { slug: "guts", isHidden: true }],
  404: [{ slug: "rivalry", isHidden: false }, { slug: "intimidate", isHidden: false }, { slug: "guts", isHidden: true }],
  405: [{ slug: "rivalry", isHidden: false }, { slug: "intimidate", isHidden: false }, { slug: "guts", isHidden: true }],
  406: [{ slug: "natural-cure", isHidden: false }, { slug: "poison-point", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  407: [{ slug: "natural-cure", isHidden: false }, { slug: "poison-point", isHidden: false }, { slug: "technician", isHidden: true }],
  408: [{ slug: "mold-breaker", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  409: [{ slug: "mold-breaker", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  410: [{ slug: "sturdy", isHidden: false }, { slug: "soundproof", isHidden: true }],
  411: [{ slug: "sturdy", isHidden: false }, { slug: "soundproof", isHidden: true }],
  412: [{ slug: "shed-skin", isHidden: false }, { slug: "overcoat", isHidden: true }],
  413: [{ slug: "anticipation", isHidden: false }, { slug: "overcoat", isHidden: true }],
  414: [{ slug: "swarm", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  415: [{ slug: "honey-gather", isHidden: false }, { slug: "hustle", isHidden: true }],
  416: [{ slug: "pressure", isHidden: false }, { slug: "unnerve", isHidden: true }],
  417: [{ slug: "run-away", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "volt-absorb", isHidden: true }],
  418: [{ slug: "swift-swim", isHidden: false }, { slug: "water-veil", isHidden: true }],
  419: [{ slug: "swift-swim", isHidden: false }, { slug: "water-veil", isHidden: true }],
  420: [{ slug: "chlorophyll", isHidden: false }],
  421: [{ slug: "flower-gift", isHidden: false }],
  422: [{ slug: "sticky-hold", isHidden: false }, { slug: "storm-drain", isHidden: false }, { slug: "sand-force", isHidden: true }],
  423: [{ slug: "sticky-hold", isHidden: false }, { slug: "storm-drain", isHidden: false }, { slug: "sand-force", isHidden: true }],
  424: [{ slug: "technician", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "skill-link", isHidden: true }],
  425: [{ slug: "aftermath", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "flare-boost", isHidden: true }],
  426: [{ slug: "aftermath", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "flare-boost", isHidden: true }],
  427: [{ slug: "run-away", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "limber", isHidden: true }],
  428: [{ slug: "cute-charm", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "limber", isHidden: true }],
  429: [{ slug: "levitate", isHidden: false }],
  430: [{ slug: "insomnia", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "moxie", isHidden: true }],
  431: [{ slug: "limber", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "keen-eye", isHidden: true }],
  432: [{ slug: "thick-fat", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "defiant", isHidden: true }],
  433: [{ slug: "levitate", isHidden: false }],
  434: [{ slug: "stench", isHidden: false }, { slug: "aftermath", isHidden: false }, { slug: "keen-eye", isHidden: true }],
  435: [{ slug: "stench", isHidden: false }, { slug: "aftermath", isHidden: false }, { slug: "keen-eye", isHidden: true }],
  436: [{ slug: "levitate", isHidden: false }, { slug: "heatproof", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  437: [{ slug: "levitate", isHidden: false }, { slug: "heatproof", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  438: [{ slug: "sturdy", isHidden: false }, { slug: "rock-head", isHidden: false }, { slug: "rattled", isHidden: true }],
  439: [{ slug: "soundproof", isHidden: false }, { slug: "filter", isHidden: false }, { slug: "technician", isHidden: true }],
  440: [{ slug: "natural-cure", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  441: [{ slug: "keen-eye", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  442: [{ slug: "pressure", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  443: [{ slug: "sand-veil", isHidden: false }, { slug: "rough-skin", isHidden: true }],
  444: [{ slug: "sand-veil", isHidden: false }, { slug: "rough-skin", isHidden: true }],
  445: [{ slug: "sand-veil", isHidden: false }, { slug: "rough-skin", isHidden: true }],
  446: [{ slug: "pickup", isHidden: false }, { slug: "thick-fat", isHidden: false }, { slug: "gluttony", isHidden: true }],
  447: [{ slug: "steadfast", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "prankster", isHidden: true }],
  448: [{ slug: "steadfast", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "justified", isHidden: true }],
  449: [{ slug: "sand-stream", isHidden: false }, { slug: "sand-force", isHidden: true }],
  450: [{ slug: "sand-stream", isHidden: false }, { slug: "sand-force", isHidden: true }],
  451: [{ slug: "battle-armor", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "keen-eye", isHidden: true }],
  452: [{ slug: "battle-armor", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "keen-eye", isHidden: true }],
  453: [{ slug: "anticipation", isHidden: false }, { slug: "dry-skin", isHidden: false }, { slug: "poison-touch", isHidden: true }],
  454: [{ slug: "anticipation", isHidden: false }, { slug: "dry-skin", isHidden: false }, { slug: "poison-touch", isHidden: true }],
  455: [{ slug: "levitate", isHidden: false }],
  456: [{ slug: "swift-swim", isHidden: false }, { slug: "storm-drain", isHidden: false }, { slug: "water-veil", isHidden: true }],
  457: [{ slug: "swift-swim", isHidden: false }, { slug: "storm-drain", isHidden: false }, { slug: "water-veil", isHidden: true }],
  458: [{ slug: "swift-swim", isHidden: false }, { slug: "water-absorb", isHidden: false }, { slug: "water-veil", isHidden: true }],
  459: [{ slug: "snow-warning", isHidden: false }, { slug: "soundproof", isHidden: true }],
  460: [{ slug: "snow-warning", isHidden: false }, { slug: "soundproof", isHidden: true }],
  461: [{ slug: "pressure", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  462: [{ slug: "magnet-pull", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "analytic", isHidden: true }],
  463: [{ slug: "own-tempo", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "cloud-nine", isHidden: true }],
  464: [{ slug: "lightning-rod", isHidden: false }, { slug: "solid-rock", isHidden: false }, { slug: "reckless", isHidden: true }],
  465: [{ slug: "chlorophyll", isHidden: false }, { slug: "leaf-guard", isHidden: false }, { slug: "regenerator", isHidden: true }],
  466: [{ slug: "motor-drive", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  467: [{ slug: "flame-body", isHidden: false }, { slug: "vital-spirit", isHidden: true }],
  468: [{ slug: "hustle", isHidden: false }, { slug: "serene-grace", isHidden: false }, { slug: "super-luck", isHidden: true }],
  469: [{ slug: "speed-boost", isHidden: false }, { slug: "tinted-lens", isHidden: false }, { slug: "frisk", isHidden: true }],
  470: [{ slug: "leaf-guard", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  471: [{ slug: "snow-cloak", isHidden: false }, { slug: "ice-body", isHidden: true }],
  472: [{ slug: "hyper-cutter", isHidden: false }, { slug: "sand-veil", isHidden: false }, { slug: "poison-heal", isHidden: true }],
  473: [{ slug: "oblivious", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  474: [{ slug: "adaptability", isHidden: false }, { slug: "download", isHidden: false }, { slug: "analytic", isHidden: true }],
  475: [{ slug: "steadfast", isHidden: false }, { slug: "sharpness", isHidden: false }, { slug: "justified", isHidden: true }],
  476: [{ slug: "sturdy", isHidden: false }, { slug: "magnet-pull", isHidden: false }, { slug: "sand-force", isHidden: true }],
  477: [{ slug: "pressure", isHidden: false }, { slug: "frisk", isHidden: true }],
  478: [{ slug: "snow-cloak", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  479: [{ slug: "levitate", isHidden: false }],
  480: [{ slug: "levitate", isHidden: false }],
  481: [{ slug: "levitate", isHidden: false }],
  482: [{ slug: "levitate", isHidden: false }],
  483: [{ slug: "pressure", isHidden: false }, { slug: "telepathy", isHidden: true }],
  484: [{ slug: "pressure", isHidden: false }, { slug: "telepathy", isHidden: true }],
  485: [{ slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: true }],
  486: [{ slug: "slow-start", isHidden: false }],
  487: [{ slug: "pressure", isHidden: false }, { slug: "telepathy", isHidden: true }],
  488: [{ slug: "levitate", isHidden: false }],
  489: [{ slug: "hydration", isHidden: false }],
  490: [{ slug: "hydration", isHidden: false }],
  491: [{ slug: "bad-dreams", isHidden: false }],
  492: [{ slug: "natural-cure", isHidden: false }],
  493: [{ slug: "multitype", isHidden: false }],
  494: [{ slug: "victory-star", isHidden: false }],
  495: [{ slug: "overgrow", isHidden: false }, { slug: "contrary", isHidden: true }],
  496: [{ slug: "overgrow", isHidden: false }, { slug: "contrary", isHidden: true }],
  497: [{ slug: "overgrow", isHidden: false }, { slug: "contrary", isHidden: true }],
  498: [{ slug: "blaze", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  499: [{ slug: "blaze", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  500: [{ slug: "blaze", isHidden: false }, { slug: "reckless", isHidden: true }],
  501: [{ slug: "torrent", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  502: [{ slug: "torrent", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  503: [{ slug: "torrent", isHidden: false }, { slug: "shell-armor", isHidden: true }],
  504: [{ slug: "run-away", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "analytic", isHidden: true }],
  505: [{ slug: "illuminate", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "analytic", isHidden: true }],
  506: [{ slug: "vital-spirit", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "run-away", isHidden: true }],
  507: [{ slug: "intimidate", isHidden: false }, { slug: "sand-rush", isHidden: false }, { slug: "scrappy", isHidden: true }],
  508: [{ slug: "intimidate", isHidden: false }, { slug: "sand-rush", isHidden: false }, { slug: "scrappy", isHidden: true }],
  509: [{ slug: "limber", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "prankster", isHidden: true }],
  510: [{ slug: "limber", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "prankster", isHidden: true }],
  511: [{ slug: "gluttony", isHidden: false }, { slug: "overgrow", isHidden: true }],
  512: [{ slug: "gluttony", isHidden: false }, { slug: "overgrow", isHidden: true }],
  513: [{ slug: "gluttony", isHidden: false }, { slug: "blaze", isHidden: true }],
  514: [{ slug: "gluttony", isHidden: false }, { slug: "blaze", isHidden: true }],
  515: [{ slug: "gluttony", isHidden: false }, { slug: "torrent", isHidden: true }],
  516: [{ slug: "gluttony", isHidden: false }, { slug: "torrent", isHidden: true }],
  517: [{ slug: "forewarn", isHidden: false }, { slug: "synchronize", isHidden: false }, { slug: "telepathy", isHidden: true }],
  518: [{ slug: "forewarn", isHidden: false }, { slug: "synchronize", isHidden: false }, { slug: "telepathy", isHidden: true }],
  519: [{ slug: "big-pecks", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "rivalry", isHidden: true }],
  520: [{ slug: "big-pecks", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "rivalry", isHidden: true }],
  521: [{ slug: "big-pecks", isHidden: false }, { slug: "super-luck", isHidden: false }, { slug: "rivalry", isHidden: true }],
  522: [{ slug: "lightning-rod", isHidden: false }, { slug: "motor-drive", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  523: [{ slug: "lightning-rod", isHidden: false }, { slug: "motor-drive", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  524: [{ slug: "sturdy", isHidden: false }, { slug: "weak-armor", isHidden: false }, { slug: "sand-force", isHidden: true }],
  525: [{ slug: "sturdy", isHidden: false }, { slug: "weak-armor", isHidden: false }, { slug: "sand-force", isHidden: true }],
  526: [{ slug: "sturdy", isHidden: false }, { slug: "sand-stream", isHidden: false }, { slug: "sand-force", isHidden: true }],
  527: [{ slug: "unaware", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "simple", isHidden: true }],
  528: [{ slug: "unaware", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "simple", isHidden: true }],
  529: [{ slug: "sand-rush", isHidden: false }, { slug: "sand-force", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  530: [{ slug: "sand-rush", isHidden: false }, { slug: "sand-force", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  531: [{ slug: "healer", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "klutz", isHidden: true }],
  532: [{ slug: "guts", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  533: [{ slug: "guts", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  534: [{ slug: "guts", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  535: [{ slug: "swift-swim", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  536: [{ slug: "swift-swim", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  537: [{ slug: "swift-swim", isHidden: false }, { slug: "poison-touch", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  538: [{ slug: "guts", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  539: [{ slug: "sturdy", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  540: [{ slug: "swarm", isHidden: false }, { slug: "chlorophyll", isHidden: false }, { slug: "overcoat", isHidden: true }],
  541: [{ slug: "leaf-guard", isHidden: false }, { slug: "chlorophyll", isHidden: false }, { slug: "overcoat", isHidden: true }],
  542: [{ slug: "swarm", isHidden: false }, { slug: "chlorophyll", isHidden: false }, { slug: "overcoat", isHidden: true }],
  543: [{ slug: "poison-point", isHidden: false }, { slug: "swarm", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  544: [{ slug: "poison-point", isHidden: false }, { slug: "swarm", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  545: [{ slug: "poison-point", isHidden: false }, { slug: "swarm", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  546: [{ slug: "prankster", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  547: [{ slug: "prankster", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "chlorophyll", isHidden: true }],
  548: [{ slug: "chlorophyll", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  549: [{ slug: "chlorophyll", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "leaf-guard", isHidden: true }],
  550: [{ slug: "reckless", isHidden: false }, { slug: "adaptability", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  551: [{ slug: "intimidate", isHidden: false }, { slug: "moxie", isHidden: false }, { slug: "anger-point", isHidden: true }],
  552: [{ slug: "intimidate", isHidden: false }, { slug: "moxie", isHidden: false }, { slug: "anger-point", isHidden: true }],
  553: [{ slug: "intimidate", isHidden: false }, { slug: "moxie", isHidden: false }, { slug: "anger-point", isHidden: true }],
  554: [{ slug: "hustle", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  555: [{ slug: "sheer-force", isHidden: false }, { slug: "zen-mode", isHidden: true }],
  556: [{ slug: "water-absorb", isHidden: false }, { slug: "chlorophyll", isHidden: false }, { slug: "storm-drain", isHidden: true }],
  557: [{ slug: "sturdy", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  558: [{ slug: "sturdy", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  559: [{ slug: "shed-skin", isHidden: false }, { slug: "moxie", isHidden: false }, { slug: "intimidate", isHidden: true }],
  560: [{ slug: "shed-skin", isHidden: false }, { slug: "moxie", isHidden: false }, { slug: "intimidate", isHidden: true }],
  561: [{ slug: "wonder-skin", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  562: [{ slug: "mummy", isHidden: false }],
  563: [{ slug: "mummy", isHidden: false }],
  564: [{ slug: "solid-rock", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  565: [{ slug: "solid-rock", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  566: [{ slug: "defeatist", isHidden: false }],
  567: [{ slug: "defeatist", isHidden: false }],
  568: [{ slug: "stench", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "aftermath", isHidden: true }],
  569: [{ slug: "stench", isHidden: false }, { slug: "weak-armor", isHidden: false }, { slug: "aftermath", isHidden: true }],
  570: [{ slug: "illusion", isHidden: false }],
  571: [{ slug: "illusion", isHidden: false }],
  572: [{ slug: "cute-charm", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "skill-link", isHidden: true }],
  573: [{ slug: "cute-charm", isHidden: false }, { slug: "technician", isHidden: false }, { slug: "skill-link", isHidden: true }],
  574: [{ slug: "frisk", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "shadow-tag", isHidden: true }],
  575: [{ slug: "frisk", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "shadow-tag", isHidden: true }],
  576: [{ slug: "frisk", isHidden: false }, { slug: "competitive", isHidden: false }, { slug: "shadow-tag", isHidden: true }],
  577: [{ slug: "overcoat", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "regenerator", isHidden: true }],
  578: [{ slug: "overcoat", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "regenerator", isHidden: true }],
  579: [{ slug: "overcoat", isHidden: false }, { slug: "magic-guard", isHidden: false }, { slug: "regenerator", isHidden: true }],
  580: [{ slug: "keen-eye", isHidden: false }, { slug: "big-pecks", isHidden: false }, { slug: "hydration", isHidden: true }],
  581: [{ slug: "keen-eye", isHidden: false }, { slug: "big-pecks", isHidden: false }, { slug: "hydration", isHidden: true }],
  582: [{ slug: "ice-body", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  583: [{ slug: "ice-body", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  584: [{ slug: "ice-body", isHidden: false }, { slug: "snow-warning", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  585: [{ slug: "chlorophyll", isHidden: false }, { slug: "sap-sipper", isHidden: false }, { slug: "serene-grace", isHidden: true }],
  586: [{ slug: "chlorophyll", isHidden: false }, { slug: "sap-sipper", isHidden: false }, { slug: "serene-grace", isHidden: true }],
  587: [{ slug: "static", isHidden: false }, { slug: "motor-drive", isHidden: true }],
  588: [{ slug: "swarm", isHidden: false }, { slug: "shed-skin", isHidden: false }, { slug: "no-guard", isHidden: true }],
  589: [{ slug: "swarm", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "overcoat", isHidden: true }],
  590: [{ slug: "effect-spore", isHidden: false }, { slug: "regenerator", isHidden: true }],
  591: [{ slug: "effect-spore", isHidden: false }, { slug: "regenerator", isHidden: true }],
  592: [{ slug: "water-absorb", isHidden: false }, { slug: "cursed-body", isHidden: false }, { slug: "damp", isHidden: true }],
  593: [{ slug: "water-absorb", isHidden: false }, { slug: "cursed-body", isHidden: false }, { slug: "damp", isHidden: true }],
  594: [{ slug: "healer", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "regenerator", isHidden: true }],
  595: [{ slug: "compound-eyes", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "swarm", isHidden: true }],
  596: [{ slug: "compound-eyes", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "swarm", isHidden: true }],
  597: [{ slug: "iron-barbs", isHidden: false }],
  598: [{ slug: "iron-barbs", isHidden: false }, { slug: "anticipation", isHidden: true }],
  599: [{ slug: "plus", isHidden: false }, { slug: "minus", isHidden: false }, { slug: "clear-body", isHidden: true }],
  600: [{ slug: "plus", isHidden: false }, { slug: "minus", isHidden: false }, { slug: "clear-body", isHidden: true }],
  601: [{ slug: "plus", isHidden: false }, { slug: "minus", isHidden: false }, { slug: "clear-body", isHidden: true }],
  602: [{ slug: "levitate", isHidden: false }],
  603: [{ slug: "levitate", isHidden: false }],
  604: [{ slug: "levitate", isHidden: false }],
  605: [{ slug: "telepathy", isHidden: false }, { slug: "synchronize", isHidden: false }, { slug: "analytic", isHidden: true }],
  606: [{ slug: "telepathy", isHidden: false }, { slug: "synchronize", isHidden: false }, { slug: "analytic", isHidden: true }],
  607: [{ slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  608: [{ slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  609: [{ slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  610: [{ slug: "rivalry", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "unnerve", isHidden: true }],
  611: [{ slug: "rivalry", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "unnerve", isHidden: true }],
  612: [{ slug: "rivalry", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "unnerve", isHidden: true }],
  613: [{ slug: "snow-cloak", isHidden: false }, { slug: "slush-rush", isHidden: false }, { slug: "rattled", isHidden: true }],
  614: [{ slug: "snow-cloak", isHidden: false }, { slug: "slush-rush", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  615: [{ slug: "levitate", isHidden: false }],
  616: [{ slug: "hydration", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "overcoat", isHidden: true }],
  617: [{ slug: "hydration", isHidden: false }, { slug: "sticky-hold", isHidden: false }, { slug: "unburden", isHidden: true }],
  618: [{ slug: "static", isHidden: false }, { slug: "limber", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  619: [{ slug: "inner-focus", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "reckless", isHidden: true }],
  620: [{ slug: "inner-focus", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "reckless", isHidden: true }],
  621: [{ slug: "rough-skin", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  622: [{ slug: "iron-fist", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "no-guard", isHidden: true }],
  623: [{ slug: "iron-fist", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "no-guard", isHidden: true }],
  624: [{ slug: "defiant", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "pressure", isHidden: true }],
  625: [{ slug: "defiant", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "pressure", isHidden: true }],
  626: [{ slug: "reckless", isHidden: false }, { slug: "sap-sipper", isHidden: false }, { slug: "soundproof", isHidden: true }],
  627: [{ slug: "keen-eye", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "hustle", isHidden: true }],
  628: [{ slug: "keen-eye", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "defiant", isHidden: true }],
  629: [{ slug: "big-pecks", isHidden: false }, { slug: "overcoat", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  630: [{ slug: "big-pecks", isHidden: false }, { slug: "overcoat", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  631: [{ slug: "gluttony", isHidden: false }, { slug: "flash-fire", isHidden: false }, { slug: "white-smoke", isHidden: true }],
  632: [{ slug: "swarm", isHidden: false }, { slug: "hustle", isHidden: false }, { slug: "truant", isHidden: true }],
  633: [{ slug: "hustle", isHidden: false }],
  634: [{ slug: "hustle", isHidden: false }],
  635: [{ slug: "levitate", isHidden: false }],
  636: [{ slug: "flame-body", isHidden: false }, { slug: "swarm", isHidden: true }],
  637: [{ slug: "flame-body", isHidden: false }, { slug: "swarm", isHidden: true }],
  638: [{ slug: "justified", isHidden: false }],
  639: [{ slug: "justified", isHidden: false }],
  640: [{ slug: "justified", isHidden: false }],
  641: [{ slug: "prankster", isHidden: false }, { slug: "defiant", isHidden: true }],
  642: [{ slug: "prankster", isHidden: false }, { slug: "defiant", isHidden: true }],
  643: [{ slug: "turboblaze", isHidden: false }],
  644: [{ slug: "teravolt", isHidden: false }],
  645: [{ slug: "sand-force", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  646: [{ slug: "pressure", isHidden: false }],
  647: [{ slug: "justified", isHidden: false }],
  648: [{ slug: "serene-grace", isHidden: false }],
  649: [{ slug: "download", isHidden: false }],
  650: [{ slug: "overgrow", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  651: [{ slug: "overgrow", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  652: [{ slug: "overgrow", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  653: [{ slug: "blaze", isHidden: false }, { slug: "magician", isHidden: true }],
  654: [{ slug: "blaze", isHidden: false }, { slug: "magician", isHidden: true }],
  655: [{ slug: "blaze", isHidden: false }, { slug: "magician", isHidden: true }],
  656: [{ slug: "torrent", isHidden: false }, { slug: "protean", isHidden: true }],
  657: [{ slug: "torrent", isHidden: false }, { slug: "protean", isHidden: true }],
  658: [{ slug: "torrent", isHidden: false }, { slug: "protean", isHidden: true }],
  659: [{ slug: "pickup", isHidden: false }, { slug: "cheek-pouch", isHidden: false }, { slug: "huge-power", isHidden: true }],
  660: [{ slug: "pickup", isHidden: false }, { slug: "cheek-pouch", isHidden: false }, { slug: "huge-power", isHidden: true }],
  661: [{ slug: "big-pecks", isHidden: false }, { slug: "gale-wings", isHidden: true }],
  662: [{ slug: "flame-body", isHidden: false }, { slug: "gale-wings", isHidden: true }],
  663: [{ slug: "flame-body", isHidden: false }, { slug: "gale-wings", isHidden: true }],
  664: [{ slug: "shield-dust", isHidden: false }, { slug: "compound-eyes", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  665: [{ slug: "shed-skin", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  666: [{ slug: "shield-dust", isHidden: false }, { slug: "compound-eyes", isHidden: false }, { slug: "friend-guard", isHidden: true }],
  667: [{ slug: "rivalry", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "moxie", isHidden: true }],
  668: [{ slug: "rivalry", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "moxie", isHidden: true }],
  669: [{ slug: "flower-veil", isHidden: false }, { slug: "symbiosis", isHidden: true }],
  670: [{ slug: "flower-veil", isHidden: false }, { slug: "symbiosis", isHidden: true }],
  671: [{ slug: "flower-veil", isHidden: false }, { slug: "symbiosis", isHidden: true }],
  672: [{ slug: "sap-sipper", isHidden: false }, { slug: "grass-pelt", isHidden: true }],
  673: [{ slug: "sap-sipper", isHidden: false }, { slug: "grass-pelt", isHidden: true }],
  674: [{ slug: "iron-fist", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "scrappy", isHidden: true }],
  675: [{ slug: "iron-fist", isHidden: false }, { slug: "mold-breaker", isHidden: false }, { slug: "scrappy", isHidden: true }],
  676: [{ slug: "fur-coat", isHidden: false }],
  677: [{ slug: "keen-eye", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  678: [{ slug: "keen-eye", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "prankster", isHidden: true }],
  679: [{ slug: "no-guard", isHidden: false }],
  680: [{ slug: "no-guard", isHidden: false }],
  681: [{ slug: "stance-change", isHidden: false }],
  682: [{ slug: "healer", isHidden: false }, { slug: "aroma-veil", isHidden: true }],
  683: [{ slug: "healer", isHidden: false }, { slug: "aroma-veil", isHidden: true }],
  684: [{ slug: "sweet-veil", isHidden: false }, { slug: "unburden", isHidden: true }],
  685: [{ slug: "sweet-veil", isHidden: false }, { slug: "unburden", isHidden: true }],
  686: [{ slug: "contrary", isHidden: false }, { slug: "suction-cups", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  687: [{ slug: "contrary", isHidden: false }, { slug: "suction-cups", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  688: [{ slug: "tough-claws", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  689: [{ slug: "tough-claws", isHidden: false }, { slug: "sniper", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  690: [{ slug: "poison-point", isHidden: false }, { slug: "poison-touch", isHidden: false }, { slug: "adaptability", isHidden: true }],
  691: [{ slug: "poison-point", isHidden: false }, { slug: "poison-touch", isHidden: false }, { slug: "adaptability", isHidden: true }],
  692: [{ slug: "mega-launcher", isHidden: false }],
  693: [{ slug: "mega-launcher", isHidden: false }],
  694: [{ slug: "dry-skin", isHidden: false }, { slug: "sand-veil", isHidden: false }, { slug: "solar-power", isHidden: true }],
  695: [{ slug: "dry-skin", isHidden: false }, { slug: "sand-veil", isHidden: false }, { slug: "solar-power", isHidden: true }],
  696: [{ slug: "strong-jaw", isHidden: false }, { slug: "sturdy", isHidden: true }],
  697: [{ slug: "strong-jaw", isHidden: false }, { slug: "rock-head", isHidden: true }],
  698: [{ slug: "refrigerate", isHidden: false }, { slug: "snow-warning", isHidden: true }],
  699: [{ slug: "refrigerate", isHidden: false }, { slug: "snow-warning", isHidden: true }],
  700: [{ slug: "cute-charm", isHidden: false }, { slug: "pixilate", isHidden: true }],
  701: [{ slug: "limber", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  702: [{ slug: "cheek-pouch", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "plus", isHidden: true }],
  703: [{ slug: "clear-body", isHidden: false }, { slug: "sturdy", isHidden: true }],
  704: [{ slug: "sap-sipper", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "gooey", isHidden: true }],
  705: [{ slug: "sap-sipper", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "gooey", isHidden: true }],
  706: [{ slug: "sap-sipper", isHidden: false }, { slug: "hydration", isHidden: false }, { slug: "gooey", isHidden: true }],
  707: [{ slug: "prankster", isHidden: false }, { slug: "magician", isHidden: true }],
  708: [{ slug: "natural-cure", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "harvest", isHidden: true }],
  709: [{ slug: "natural-cure", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "harvest", isHidden: true }],
  710: [{ slug: "pickup", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "insomnia", isHidden: true }],
  711: [{ slug: "pickup", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "insomnia", isHidden: true }],
  712: [{ slug: "own-tempo", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "sturdy", isHidden: true }],
  713: [{ slug: "own-tempo", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "sturdy", isHidden: true }],
  714: [{ slug: "frisk", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "telepathy", isHidden: true }],
  715: [{ slug: "frisk", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "telepathy", isHidden: true }],
  716: [{ slug: "fairy-aura", isHidden: false }],
  717: [{ slug: "dark-aura", isHidden: false }],
  718: [{ slug: "aura-break", isHidden: false }],
  719: [{ slug: "clear-body", isHidden: false }],
  720: [{ slug: "magician", isHidden: false }],
  721: [{ slug: "water-absorb", isHidden: false }],
  722: [{ slug: "overgrow", isHidden: false }, { slug: "long-reach", isHidden: true }],
  723: [{ slug: "overgrow", isHidden: false }, { slug: "long-reach", isHidden: true }],
  724: [{ slug: "overgrow", isHidden: false }, { slug: "long-reach", isHidden: true }],
  725: [{ slug: "blaze", isHidden: false }, { slug: "intimidate", isHidden: true }],
  726: [{ slug: "blaze", isHidden: false }, { slug: "intimidate", isHidden: true }],
  727: [{ slug: "blaze", isHidden: false }, { slug: "intimidate", isHidden: true }],
  728: [{ slug: "torrent", isHidden: false }, { slug: "liquid-voice", isHidden: true }],
  729: [{ slug: "torrent", isHidden: false }, { slug: "liquid-voice", isHidden: true }],
  730: [{ slug: "torrent", isHidden: false }, { slug: "liquid-voice", isHidden: true }],
  731: [{ slug: "keen-eye", isHidden: false }, { slug: "skill-link", isHidden: false }, { slug: "pickup", isHidden: true }],
  732: [{ slug: "keen-eye", isHidden: false }, { slug: "skill-link", isHidden: false }, { slug: "pickup", isHidden: true }],
  733: [{ slug: "keen-eye", isHidden: false }, { slug: "skill-link", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  734: [{ slug: "stakeout", isHidden: false }, { slug: "strong-jaw", isHidden: false }, { slug: "adaptability", isHidden: true }],
  735: [{ slug: "stakeout", isHidden: false }, { slug: "strong-jaw", isHidden: false }, { slug: "adaptability", isHidden: true }],
  736: [{ slug: "swarm", isHidden: false }],
  737: [{ slug: "battery", isHidden: false }],
  738: [{ slug: "levitate", isHidden: false }],
  739: [{ slug: "hyper-cutter", isHidden: false }, { slug: "iron-fist", isHidden: false }, { slug: "anger-point", isHidden: true }],
  740: [{ slug: "hyper-cutter", isHidden: false }, { slug: "iron-fist", isHidden: false }, { slug: "anger-point", isHidden: true }],
  741: [{ slug: "dancer", isHidden: false }],
  742: [{ slug: "honey-gather", isHidden: false }, { slug: "shield-dust", isHidden: false }, { slug: "sweet-veil", isHidden: true }],
  743: [{ slug: "honey-gather", isHidden: false }, { slug: "shield-dust", isHidden: false }, { slug: "sweet-veil", isHidden: true }],
  744: [{ slug: "keen-eye", isHidden: false }, { slug: "vital-spirit", isHidden: false }, { slug: "steadfast", isHidden: true }],
  745: [{ slug: "keen-eye", isHidden: false }, { slug: "sand-rush", isHidden: false }, { slug: "steadfast", isHidden: true }],
  746: [{ slug: "schooling", isHidden: false }],
  747: [{ slug: "merciless", isHidden: false }, { slug: "limber", isHidden: false }, { slug: "regenerator", isHidden: true }],
  748: [{ slug: "merciless", isHidden: false }, { slug: "limber", isHidden: false }, { slug: "regenerator", isHidden: true }],
  749: [{ slug: "own-tempo", isHidden: false }, { slug: "stamina", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  750: [{ slug: "own-tempo", isHidden: false }, { slug: "stamina", isHidden: false }, { slug: "inner-focus", isHidden: true }],
  751: [{ slug: "water-bubble", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  752: [{ slug: "water-bubble", isHidden: false }, { slug: "water-absorb", isHidden: true }],
  753: [{ slug: "leaf-guard", isHidden: false }, { slug: "contrary", isHidden: true }],
  754: [{ slug: "leaf-guard", isHidden: false }, { slug: "contrary", isHidden: true }],
  755: [{ slug: "illuminate", isHidden: false }, { slug: "effect-spore", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  756: [{ slug: "illuminate", isHidden: false }, { slug: "effect-spore", isHidden: false }, { slug: "rain-dish", isHidden: true }],
  757: [{ slug: "corrosion", isHidden: false }, { slug: "oblivious", isHidden: true }],
  758: [{ slug: "corrosion", isHidden: false }, { slug: "oblivious", isHidden: true }],
  759: [{ slug: "fluffy", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "cute-charm", isHidden: true }],
  760: [{ slug: "fluffy", isHidden: false }, { slug: "klutz", isHidden: false }, { slug: "unnerve", isHidden: true }],
  761: [{ slug: "leaf-guard", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "sweet-veil", isHidden: true }],
  762: [{ slug: "leaf-guard", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "sweet-veil", isHidden: true }],
  763: [{ slug: "leaf-guard", isHidden: false }, { slug: "queenly-majesty", isHidden: false }, { slug: "sweet-veil", isHidden: true }],
  764: [{ slug: "flower-veil", isHidden: false }, { slug: "triage", isHidden: false }, { slug: "natural-cure", isHidden: true }],
  765: [{ slug: "inner-focus", isHidden: false }, { slug: "telepathy", isHidden: false }, { slug: "symbiosis", isHidden: true }],
  766: [{ slug: "receiver", isHidden: false }, { slug: "defiant", isHidden: true }],
  767: [{ slug: "wimp-out", isHidden: false }],
  768: [{ slug: "emergency-exit", isHidden: false }],
  769: [{ slug: "water-compaction", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  770: [{ slug: "water-compaction", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  771: [{ slug: "innards-out", isHidden: false }, { slug: "unaware", isHidden: true }],
  772: [{ slug: "battle-armor", isHidden: false }],
  773: [{ slug: "rks-system", isHidden: false }],
  774: [{ slug: "shields-down", isHidden: false }],
  775: [{ slug: "comatose", isHidden: false }],
  776: [{ slug: "shell-armor", isHidden: false }],
  777: [{ slug: "iron-barbs", isHidden: false }, { slug: "lightning-rod", isHidden: false }, { slug: "sturdy", isHidden: true }],
  778: [{ slug: "disguise", isHidden: false }],
  779: [{ slug: "dazzling", isHidden: false }, { slug: "strong-jaw", isHidden: false }, { slug: "wonder-skin", isHidden: true }],
  780: [{ slug: "berserk", isHidden: false }, { slug: "sap-sipper", isHidden: false }, { slug: "cloud-nine", isHidden: true }],
  781: [{ slug: "steelworker", isHidden: false }],
  782: [{ slug: "bulletproof", isHidden: false }, { slug: "soundproof", isHidden: false }, { slug: "overcoat", isHidden: true }],
  783: [{ slug: "bulletproof", isHidden: false }, { slug: "soundproof", isHidden: false }, { slug: "overcoat", isHidden: true }],
  784: [{ slug: "bulletproof", isHidden: false }, { slug: "soundproof", isHidden: false }, { slug: "overcoat", isHidden: true }],
  785: [{ slug: "electric-surge", isHidden: false }, { slug: "telepathy", isHidden: true }],
  786: [{ slug: "psychic-surge", isHidden: false }, { slug: "telepathy", isHidden: true }],
  787: [{ slug: "grassy-surge", isHidden: false }, { slug: "telepathy", isHidden: true }],
  788: [{ slug: "misty-surge", isHidden: false }, { slug: "telepathy", isHidden: true }],
  789: [{ slug: "unaware", isHidden: false }],
  790: [{ slug: "sturdy", isHidden: false }],
  791: [{ slug: "full-metal-body", isHidden: false }],
  792: [{ slug: "shadow-shield", isHidden: false }],
  793: [{ slug: "beast-boost", isHidden: false }],
  794: [{ slug: "beast-boost", isHidden: false }],
  795: [{ slug: "beast-boost", isHidden: false }],
  796: [{ slug: "beast-boost", isHidden: false }],
  797: [{ slug: "beast-boost", isHidden: false }],
  798: [{ slug: "beast-boost", isHidden: false }],
  799: [{ slug: "beast-boost", isHidden: false }],
  800: [{ slug: "prism-armor", isHidden: false }],
  801: [{ slug: "soul-heart", isHidden: false }],
  802: [{ slug: "technician", isHidden: false }],
  803: [{ slug: "beast-boost", isHidden: false }],
  804: [{ slug: "beast-boost", isHidden: false }],
  805: [{ slug: "beast-boost", isHidden: false }],
  806: [{ slug: "beast-boost", isHidden: false }],
  807: [{ slug: "volt-absorb", isHidden: false }],
  808: [{ slug: "magnet-pull", isHidden: false }],
  809: [{ slug: "iron-fist", isHidden: false }],
  810: [{ slug: "overgrow", isHidden: false }, { slug: "grassy-surge", isHidden: true }],
  811: [{ slug: "overgrow", isHidden: false }, { slug: "grassy-surge", isHidden: true }],
  812: [{ slug: "overgrow", isHidden: false }, { slug: "grassy-surge", isHidden: true }],
  813: [{ slug: "blaze", isHidden: false }, { slug: "libero", isHidden: true }],
  814: [{ slug: "blaze", isHidden: false }, { slug: "libero", isHidden: true }],
  815: [{ slug: "blaze", isHidden: false }, { slug: "libero", isHidden: true }],
  816: [{ slug: "torrent", isHidden: false }, { slug: "sniper", isHidden: true }],
  817: [{ slug: "torrent", isHidden: false }, { slug: "sniper", isHidden: true }],
  818: [{ slug: "torrent", isHidden: false }, { slug: "sniper", isHidden: true }],
  819: [{ slug: "cheek-pouch", isHidden: false }, { slug: "gluttony", isHidden: true }],
  820: [{ slug: "cheek-pouch", isHidden: false }, { slug: "gluttony", isHidden: true }],
  821: [{ slug: "keen-eye", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  822: [{ slug: "keen-eye", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "big-pecks", isHidden: true }],
  823: [{ slug: "pressure", isHidden: false }, { slug: "unnerve", isHidden: false }, { slug: "mirror-armor", isHidden: true }],
  824: [{ slug: "swarm", isHidden: false }, { slug: "compound-eyes", isHidden: false }, { slug: "telepathy", isHidden: true }],
  825: [{ slug: "swarm", isHidden: false }, { slug: "compound-eyes", isHidden: false }, { slug: "telepathy", isHidden: true }],
  826: [{ slug: "swarm", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "telepathy", isHidden: true }],
  827: [{ slug: "run-away", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "stakeout", isHidden: true }],
  828: [{ slug: "run-away", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "stakeout", isHidden: true }],
  829: [{ slug: "cotton-down", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "effect-spore", isHidden: true }],
  830: [{ slug: "cotton-down", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "effect-spore", isHidden: true }],
  831: [{ slug: "fluffy", isHidden: false }, { slug: "run-away", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  832: [{ slug: "fluffy", isHidden: false }, { slug: "steadfast", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  833: [{ slug: "strong-jaw", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  834: [{ slug: "strong-jaw", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "swift-swim", isHidden: true }],
  835: [{ slug: "ball-fetch", isHidden: false }, { slug: "rattled", isHidden: true }],
  836: [{ slug: "strong-jaw", isHidden: false }, { slug: "competitive", isHidden: true }],
  837: [{ slug: "steam-engine", isHidden: false }, { slug: "heatproof", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  838: [{ slug: "steam-engine", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  839: [{ slug: "steam-engine", isHidden: false }, { slug: "flame-body", isHidden: false }, { slug: "flash-fire", isHidden: true }],
  840: [{ slug: "ripen", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "bulletproof", isHidden: true }],
  841: [{ slug: "ripen", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "hustle", isHidden: true }],
  842: [{ slug: "ripen", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  843: [{ slug: "sand-spit", isHidden: false }, { slug: "shed-skin", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  844: [{ slug: "sand-spit", isHidden: false }, { slug: "shed-skin", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  845: [{ slug: "gulp-missile", isHidden: false }],
  846: [{ slug: "swift-swim", isHidden: false }, { slug: "propeller-tail", isHidden: true }],
  847: [{ slug: "swift-swim", isHidden: false }, { slug: "propeller-tail", isHidden: true }],
  848: [{ slug: "rattled", isHidden: false }, { slug: "static", isHidden: false }, { slug: "klutz", isHidden: true }],
  849: [{ slug: "punk-rock", isHidden: false }, { slug: "plus", isHidden: false }, { slug: "technician", isHidden: true }],
  850: [{ slug: "flash-fire", isHidden: false }, { slug: "white-smoke", isHidden: false }, { slug: "flame-body", isHidden: true }],
  851: [{ slug: "flash-fire", isHidden: false }, { slug: "white-smoke", isHidden: false }, { slug: "flame-body", isHidden: true }],
  852: [{ slug: "limber", isHidden: false }, { slug: "technician", isHidden: true }],
  853: [{ slug: "limber", isHidden: false }, { slug: "technician", isHidden: true }],
  854: [{ slug: "weak-armor", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  855: [{ slug: "weak-armor", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  856: [{ slug: "healer", isHidden: false }, { slug: "anticipation", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  857: [{ slug: "healer", isHidden: false }, { slug: "anticipation", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  858: [{ slug: "healer", isHidden: false }, { slug: "anticipation", isHidden: false }, { slug: "magic-bounce", isHidden: true }],
  859: [{ slug: "prankster", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  860: [{ slug: "prankster", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  861: [{ slug: "prankster", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  862: [{ slug: "reckless", isHidden: false }, { slug: "guts", isHidden: false }, { slug: "defiant", isHidden: true }],
  863: [{ slug: "battle-armor", isHidden: false }, { slug: "tough-claws", isHidden: false }, { slug: "steely-spirit", isHidden: true }],
  864: [{ slug: "weak-armor", isHidden: false }, { slug: "perish-body", isHidden: true }],
  865: [{ slug: "steadfast", isHidden: false }, { slug: "scrappy", isHidden: true }],
  866: [{ slug: "tangled-feet", isHidden: false }, { slug: "screen-cleaner", isHidden: false }, { slug: "ice-body", isHidden: true }],
  867: [{ slug: "wandering-spirit", isHidden: false }],
  868: [{ slug: "sweet-veil", isHidden: false }, { slug: "aroma-veil", isHidden: true }],
  869: [{ slug: "sweet-veil", isHidden: false }, { slug: "aroma-veil", isHidden: true }],
  870: [{ slug: "battle-armor", isHidden: false }, { slug: "defiant", isHidden: true }],
  871: [{ slug: "lightning-rod", isHidden: false }, { slug: "electric-surge", isHidden: true }],
  872: [{ slug: "shield-dust", isHidden: false }, { slug: "ice-scales", isHidden: true }],
  873: [{ slug: "shield-dust", isHidden: false }, { slug: "ice-scales", isHidden: true }],
  874: [{ slug: "power-spot", isHidden: false }],
  875: [{ slug: "ice-face", isHidden: false }],
  876: [{ slug: "inner-focus", isHidden: false }, { slug: "synchronize", isHidden: false }, { slug: "psychic-surge", isHidden: true }],
  877: [{ slug: "hunger-switch", isHidden: false }],
  878: [{ slug: "sheer-force", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  879: [{ slug: "sheer-force", isHidden: false }, { slug: "heavy-metal", isHidden: true }],
  880: [{ slug: "volt-absorb", isHidden: false }, { slug: "hustle", isHidden: false }, { slug: "sand-rush", isHidden: true }],
  881: [{ slug: "volt-absorb", isHidden: false }, { slug: "static", isHidden: false }, { slug: "slush-rush", isHidden: true }],
  882: [{ slug: "water-absorb", isHidden: false }, { slug: "strong-jaw", isHidden: false }, { slug: "sand-rush", isHidden: true }],
  883: [{ slug: "water-absorb", isHidden: false }, { slug: "ice-body", isHidden: false }, { slug: "slush-rush", isHidden: true }],
  884: [{ slug: "light-metal", isHidden: false }, { slug: "heavy-metal", isHidden: false }, { slug: "stalwart", isHidden: true }],
  885: [{ slug: "clear-body", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  886: [{ slug: "clear-body", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  887: [{ slug: "clear-body", isHidden: false }, { slug: "infiltrator", isHidden: false }, { slug: "cursed-body", isHidden: true }],
  888: [{ slug: "intrepid-sword", isHidden: false }],
  889: [{ slug: "dauntless-shield", isHidden: false }],
  890: [{ slug: "pressure", isHidden: false }],
  891: [{ slug: "inner-focus", isHidden: false }],
  892: [{ slug: "unseen-fist", isHidden: false }],
  893: [{ slug: "leaf-guard", isHidden: false }],
  894: [{ slug: "transistor", isHidden: false }],
  895: [{ slug: "dragons-maw", isHidden: false }],
  896: [{ slug: "chilling-neigh", isHidden: false }],
  897: [{ slug: "grim-neigh", isHidden: false }],
  898: [{ slug: "unnerve", isHidden: false }],
  899: [{ slug: "intimidate", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  900: [{ slug: "swarm", isHidden: false }, { slug: "sheer-force", isHidden: false }, { slug: "sharpness", isHidden: true }],
  901: [{ slug: "guts", isHidden: false }, { slug: "bulletproof", isHidden: false }, { slug: "unnerve", isHidden: true }],
  902: [{ slug: "swift-swim", isHidden: false }, { slug: "adaptability", isHidden: false }, { slug: "mold-breaker", isHidden: true }],
  903: [{ slug: "pressure", isHidden: false }, { slug: "unburden", isHidden: false }, { slug: "poison-touch", isHidden: true }],
  904: [{ slug: "poison-point", isHidden: false }, { slug: "swift-swim", isHidden: false }, { slug: "intimidate", isHidden: true }],
  905: [{ slug: "cute-charm", isHidden: false }, { slug: "contrary", isHidden: true }],
  906: [{ slug: "overgrow", isHidden: false }, { slug: "protean", isHidden: true }],
  907: [{ slug: "overgrow", isHidden: false }, { slug: "protean", isHidden: true }],
  908: [{ slug: "overgrow", isHidden: false }, { slug: "protean", isHidden: true }],
  909: [{ slug: "blaze", isHidden: false }, { slug: "unaware", isHidden: true }],
  910: [{ slug: "blaze", isHidden: false }, { slug: "unaware", isHidden: true }],
  911: [{ slug: "blaze", isHidden: false }, { slug: "unaware", isHidden: true }],
  912: [{ slug: "torrent", isHidden: false }, { slug: "moxie", isHidden: true }],
  913: [{ slug: "torrent", isHidden: false }, { slug: "moxie", isHidden: true }],
  914: [{ slug: "torrent", isHidden: false }, { slug: "moxie", isHidden: true }],
  915: [{ slug: "aroma-veil", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  916: [{ slug: "lingering-aroma", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "thick-fat", isHidden: true }],
  917: [{ slug: "insomnia", isHidden: false }, { slug: "stakeout", isHidden: true }],
  918: [{ slug: "insomnia", isHidden: false }, { slug: "stakeout", isHidden: true }],
  919: [{ slug: "swarm", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  920: [{ slug: "swarm", isHidden: false }, { slug: "tinted-lens", isHidden: true }],
  921: [{ slug: "static", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  922: [{ slug: "volt-absorb", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  923: [{ slug: "volt-absorb", isHidden: false }, { slug: "natural-cure", isHidden: false }, { slug: "iron-fist", isHidden: true }],
  924: [{ slug: "run-away", isHidden: false }, { slug: "pickup", isHidden: false }, { slug: "own-tempo", isHidden: true }],
  925: [{ slug: "friend-guard", isHidden: false }, { slug: "cheek-pouch", isHidden: false }, { slug: "technician", isHidden: true }],
  926: [{ slug: "own-tempo", isHidden: false }, { slug: "klutz", isHidden: true }],
  927: [{ slug: "well-baked-body", isHidden: false }, { slug: "aroma-veil", isHidden: true }],
  928: [{ slug: "early-bird", isHidden: false }, { slug: "harvest", isHidden: true }],
  929: [{ slug: "early-bird", isHidden: false }, { slug: "harvest", isHidden: true }],
  930: [{ slug: "seed-sower", isHidden: false }, { slug: "harvest", isHidden: true }],
  931: [{ slug: "intimidate", isHidden: false }, { slug: "hustle", isHidden: false }, { slug: "guts", isHidden: true }],
  932: [{ slug: "purifying-salt", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "clear-body", isHidden: true }],
  933: [{ slug: "purifying-salt", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "clear-body", isHidden: true }],
  934: [{ slug: "purifying-salt", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "clear-body", isHidden: true }],
  935: [{ slug: "flash-fire", isHidden: false }, { slug: "flame-body", isHidden: true }],
  936: [{ slug: "flash-fire", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  937: [{ slug: "flash-fire", isHidden: false }, { slug: "weak-armor", isHidden: true }],
  938: [{ slug: "own-tempo", isHidden: false }, { slug: "static", isHidden: false }, { slug: "damp", isHidden: true }],
  939: [{ slug: "electromorphosis", isHidden: false }, { slug: "static", isHidden: false }, { slug: "damp", isHidden: true }],
  940: [{ slug: "wind-power", isHidden: false }, { slug: "volt-absorb", isHidden: false }, { slug: "competitive", isHidden: true }],
  941: [{ slug: "wind-power", isHidden: false }, { slug: "volt-absorb", isHidden: false }, { slug: "competitive", isHidden: true }],
  942: [{ slug: "intimidate", isHidden: false }, { slug: "run-away", isHidden: false }, { slug: "stakeout", isHidden: true }],
  943: [{ slug: "intimidate", isHidden: false }, { slug: "guard-dog", isHidden: false }, { slug: "stakeout", isHidden: true }],
  944: [{ slug: "unburden", isHidden: false }, { slug: "pickpocket", isHidden: false }, { slug: "prankster", isHidden: true }],
  945: [{ slug: "unburden", isHidden: false }, { slug: "poison-touch", isHidden: false }, { slug: "prankster", isHidden: true }],
  946: [{ slug: "wind-rider", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  947: [{ slug: "wind-rider", isHidden: false }, { slug: "infiltrator", isHidden: true }],
  948: [{ slug: "mycelium-might", isHidden: false }],
  949: [{ slug: "mycelium-might", isHidden: false }],
  950: [{ slug: "anger-shell", isHidden: false }, { slug: "shell-armor", isHidden: false }, { slug: "regenerator", isHidden: true }],
  951: [{ slug: "chlorophyll", isHidden: false }, { slug: "insomnia", isHidden: false }, { slug: "klutz", isHidden: true }],
  952: [{ slug: "chlorophyll", isHidden: false }, { slug: "insomnia", isHidden: false }, { slug: "moody", isHidden: true }],
  953: [{ slug: "compound-eyes", isHidden: false }, { slug: "shed-skin", isHidden: true }],
  954: [{ slug: "synchronize", isHidden: false }, { slug: "telepathy", isHidden: true }],
  955: [{ slug: "anticipation", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  956: [{ slug: "opportunist", isHidden: false }, { slug: "frisk", isHidden: false }, { slug: "speed-boost", isHidden: true }],
  957: [{ slug: "mold-breaker", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  958: [{ slug: "mold-breaker", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  959: [{ slug: "mold-breaker", isHidden: false }, { slug: "own-tempo", isHidden: false }, { slug: "pickpocket", isHidden: true }],
  960: [{ slug: "gooey", isHidden: false }, { slug: "rattled", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  961: [{ slug: "gooey", isHidden: false }, { slug: "rattled", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  962: [{ slug: "big-pecks", isHidden: false }, { slug: "keen-eye", isHidden: false }, { slug: "rocky-payload", isHidden: true }],
  963: [{ slug: "water-veil", isHidden: false }],
  964: [{ slug: "zero-to-hero", isHidden: false }],
  965: [{ slug: "overcoat", isHidden: false }, { slug: "slow-start", isHidden: true }],
  966: [{ slug: "overcoat", isHidden: false }, { slug: "filter", isHidden: true }],
  967: [{ slug: "shed-skin", isHidden: false }, { slug: "regenerator", isHidden: true }],
  968: [{ slug: "earth-eater", isHidden: false }, { slug: "sand-veil", isHidden: true }],
  969: [{ slug: "toxic-debris", isHidden: false }, { slug: "corrosion", isHidden: true }],
  970: [{ slug: "toxic-debris", isHidden: false }, { slug: "corrosion", isHidden: true }],
  971: [{ slug: "pickup", isHidden: false }, { slug: "fluffy", isHidden: true }],
  972: [{ slug: "sand-rush", isHidden: false }, { slug: "fluffy", isHidden: true }],
  973: [{ slug: "scrappy", isHidden: false }, { slug: "tangled-feet", isHidden: false }, { slug: "costar", isHidden: true }],
  974: [{ slug: "thick-fat", isHidden: false }, { slug: "snow-cloak", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  975: [{ slug: "thick-fat", isHidden: false }, { slug: "slush-rush", isHidden: false }, { slug: "sheer-force", isHidden: true }],
  976: [{ slug: "mold-breaker", isHidden: false }, { slug: "sharpness", isHidden: true }],
  977: [{ slug: "unaware", isHidden: false }, { slug: "oblivious", isHidden: false }, { slug: "water-veil", isHidden: true }],
  978: [{ slug: "commander", isHidden: false }, { slug: "storm-drain", isHidden: true }],
  979: [{ slug: "vital-spirit", isHidden: false }, { slug: "inner-focus", isHidden: false }, { slug: "defiant", isHidden: true }],
  980: [{ slug: "poison-point", isHidden: false }, { slug: "water-absorb", isHidden: false }, { slug: "unaware", isHidden: true }],
  981: [{ slug: "cud-chew", isHidden: false }, { slug: "armor-tail", isHidden: false }, { slug: "sap-sipper", isHidden: true }],
  982: [{ slug: "serene-grace", isHidden: false }, { slug: "run-away", isHidden: false }, { slug: "rattled", isHidden: true }],
  983: [{ slug: "defiant", isHidden: false }, { slug: "supreme-overlord", isHidden: false }, { slug: "pressure", isHidden: true }],
  984: [{ slug: "protosynthesis", isHidden: false }],
  985: [{ slug: "protosynthesis", isHidden: false }],
  986: [{ slug: "protosynthesis", isHidden: false }],
  987: [{ slug: "protosynthesis", isHidden: false }],
  988: [{ slug: "protosynthesis", isHidden: false }],
  989: [{ slug: "protosynthesis", isHidden: false }],
  990: [{ slug: "quark-drive", isHidden: false }],
  991: [{ slug: "quark-drive", isHidden: false }],
  992: [{ slug: "quark-drive", isHidden: false }],
  993: [{ slug: "quark-drive", isHidden: false }],
  994: [{ slug: "quark-drive", isHidden: false }],
  995: [{ slug: "quark-drive", isHidden: false }],
  996: [{ slug: "thermal-exchange", isHidden: false }, { slug: "ice-body", isHidden: true }],
  997: [{ slug: "thermal-exchange", isHidden: false }, { slug: "ice-body", isHidden: true }],
  998: [{ slug: "thermal-exchange", isHidden: false }, { slug: "ice-body", isHidden: true }],
  999: [{ slug: "rattled", isHidden: false }],
  1e3: [{ slug: "good-as-gold", isHidden: false }],
  1001: [{ slug: "tablets-of-ruin", isHidden: false }],
  1002: [{ slug: "sword-of-ruin", isHidden: false }],
  1003: [{ slug: "vessel-of-ruin", isHidden: false }],
  1004: [{ slug: "beads-of-ruin", isHidden: false }],
  1005: [{ slug: "protosynthesis", isHidden: false }],
  1006: [{ slug: "quark-drive", isHidden: false }],
  1007: [{ slug: "orichalcum-pulse", isHidden: false }],
  1008: [{ slug: "hadron-engine", isHidden: false }],
  1009: [{ slug: "protosynthesis", isHidden: false }],
  1010: [{ slug: "quark-drive", isHidden: false }],
  1011: [{ slug: "supersweet-syrup", isHidden: false }, { slug: "gluttony", isHidden: false }, { slug: "sticky-hold", isHidden: true }],
  1012: [{ slug: "hospitality", isHidden: false }, { slug: "heatproof", isHidden: true }],
  1013: [{ slug: "hospitality", isHidden: false }, { slug: "heatproof", isHidden: true }],
  1014: [{ slug: "toxic-chain", isHidden: false }, { slug: "guard-dog", isHidden: true }],
  1015: [{ slug: "toxic-chain", isHidden: false }, { slug: "frisk", isHidden: true }],
  1016: [{ slug: "toxic-chain", isHidden: false }, { slug: "technician", isHidden: true }],
  1017: [{ slug: "defiant", isHidden: false }],
  1018: [{ slug: "stamina", isHidden: false }, { slug: "sturdy", isHidden: false }, { slug: "stalwart", isHidden: true }],
  1019: [{ slug: "supersweet-syrup", isHidden: false }, { slug: "regenerator", isHidden: false }, { slug: "sticky-hold", isHidden: true }],
  1020: [{ slug: "protosynthesis", isHidden: false }],
  1021: [{ slug: "protosynthesis", isHidden: false }],
  1022: [{ slug: "quark-drive", isHidden: false }],
  1023: [{ slug: "quark-drive", isHidden: false }],
  1024: [{ slug: "tera-shift", isHidden: false }],
  1025: [{ slug: "poison-puppeteer", isHidden: false }]
};

// src/data/pokemon.ts
var TYPE_MAP = {
  Normal: "\u4E00\u822C",
  Fire: "\u706B",
  Water: "\u6C34",
  Grass: "\u8349",
  Electric: "\u7535",
  Ice: "\u51B0",
  Fighting: "\u683C\u6597",
  Poison: "\u6BD2",
  Ground: "\u5730\u9762",
  Flying: "\u98DE\u884C",
  Psychic: "\u8D85\u80FD\u529B",
  Bug: "\u866B",
  Rock: "\u5CA9\u77F3",
  Ghost: "\u5E7D\u7075",
  Dragon: "\u9F99",
  Steel: "\u94A2",
  Fairy: "\u5996\u7CBE",
  Dark: "\u6076"
};
var RAW_POKEMON_DATA = [
  [
    1,
    "\u5999\u86D9\u79CD\u5B50",
    "Bulbasaur",
    ["Grass", "Poison"],
    [45, 49, 49, 65, 65, 45],
    0.7,
    6.9,
    "\u8302\u76DB (Overgrow)",
    "\u5728\u5B83\u8BDE\u751F\u7684\u65F6\u5019\uFF0C\u80CC\u4E0A\u5C31\u6709\u4E00\u4E2A\u602A\u602A\u7684\u690D\u7269\u79CD\u5B50\u3002\u5B83\u4F1A\u548C\u8EAB\u4F53\u4E00\u8D77\u6210\u957F\u3002\u5B83\u7684\u79CD\u5B50\u53EF\u50A8\u5B58\u8425\u517B\u3002",
    [1, 2, 3]
  ],
  [
    2,
    "\u5999\u86D9\u8349",
    "Ivysaur",
    ["Grass", "Poison"],
    [60, 62, 63, 80, 80, 60],
    1,
    13,
    "\u8302\u76DB (Overgrow)",
    "\u5F53\u5B83\u80CC\u4E0A\u7684\u82B1\u82DE\u957F\u5927\u540E\uFF0C\u4F3C\u4E4E\u5C31\u65E0\u6CD5\u518D\u7528\u540E\u811A\u7AD9\u7ACB\u3002\u5982\u679C\u5B83\u7684\u80CC\u90E8\u5F00\u59CB\u5438\u6536\u9633\u5149\uFF0C\u90A3\u5C31\u610F\u5473\u7740\u5B83\u7684\u82B1\u5373\u5C06\u7EFD\u653E\u3002",
    [1, 2, 3]
  ],
  [
    3,
    "\u5999\u86D9\u82B1",
    "Venusaur",
    ["Grass", "Poison"],
    [80, 82, 83, 100, 100, 80],
    2,
    100,
    "\u8302\u76DB (Overgrow)",
    "\u636E\u8BF4\u5B83\u80CC\u4E0A\u7684\u5927\u82B1\u5728\u5438\u6536\u4E86\u5145\u8DB3\u7684\u9633\u5149\u540E\uFF0C\u4F1A\u6563\u53D1\u51FA\u4E00\u79CD\u8BA9\u4EBA\u5FC3\u60C5\u6C89\u9759\u7684\u9999\u6C14\u3002",
    [1, 2, 3]
  ],
  [
    4,
    "\u5C0F\u706B\u9F99",
    "Charmander",
    ["Fire"],
    [39, 52, 43, 60, 50, 65],
    0.6,
    8.5,
    "\u731B\u706B (Blaze)",
    "\u4ECE\u51FA\u751F\u7684\u65F6\u5019\u8D77\u5C3E\u5DF4\u4E0A\u5C31\u6709\u706B\u7130\u5728\u71C3\u70E7\u3002\u5C3E\u5DF4\u4E0A\u7684\u706B\u7130\u4EE3\u8868\u7740\u5B83\u7684\u751F\u547D\u529B\u3002\u5982\u679C\u5B83\u5F88\u5065\u5EB7\uFF0C\u706B\u7130\u5C31\u4F1A\u718A\u718A\u71C3\u70E7\u3002",
    [4, 5, 6]
  ],
  [
    5,
    "\u706B\u6050\u9F99",
    "Charmeleon",
    ["Fire"],
    [58, 64, 58, 80, 65, 80],
    1.1,
    19,
    "\u731B\u706B (Blaze)",
    "\u6027\u683C\u7C97\u66B4\uFF0C\u5982\u679C\u88AB\u5B83\u90A3\u9510\u5229\u7684\u722A\u5B50\u6495\u788E\u7684\u8BDD\uFF0C\u4F24\u53E3\u4F1A\u6D41\u51FA\u6EDA\u70EB\u7684\u8840\u6DB2\u3002\u4E00\u65E6\u6FC0\u52A8\u5C31\u4F1A\u55B7\u51FA\u767D\u70ED\u7684\u706B\u7130\u3002",
    [4, 5, 6]
  ],
  [
    6,
    "\u55B7\u706B\u9F99",
    "Charizard",
    ["Fire", "Flying"],
    [78, 84, 78, 109, 85, 100],
    1.7,
    90.5,
    "\u731B\u706B (Blaze)",
    "\u80FD\u591F\u7528\u7FC5\u8180\u5728\u79BB\u5730\u97621400\u7C73\u7684\u9AD8\u5EA6\u98DE\u884C\u3002\u53E3\u4E2D\u80FD\u5410\u51FA\u8FDE\u5CA9\u77F3\u90FD\u80FD\u7194\u5316\u7684\u70BD\u70ED\u706B\u7130\u3002",
    [4, 5, 6]
  ],
  [
    7,
    "\u6770\u5C3C\u9F9F",
    "Squirtle",
    ["Water"],
    [44, 48, 65, 50, 64, 43],
    0.5,
    9,
    "\u6FC0\u6D41 (Torrent)",
    "\u51FA\u751F\u540E\u80CC\u90E8\u4F1A\u81A8\u80C0\u5E76\u53D8\u786C\uFF0C\u5F62\u6210\u575A\u56FA\u7684\u7532\u58F3\u3002\u9047\u5230\u5371\u9669\u65F6\u4F1A\u628A\u624B\u811A\u7F29\u8FDB\u7532\u58F3\u91CC\uFF0C\u5E76\u4ECE\u53E3\u4E2D\u55B7\u51FA\u5F3A\u529B\u7684\u6C34\u6D41\u3002",
    [7, 8, 9]
  ],
  [
    8,
    "\u5361\u54AA\u9F9F",
    "Wartortle",
    ["Water"],
    [59, 63, 80, 65, 80, 58],
    1,
    22.5,
    "\u6FC0\u6D41 (Torrent)",
    "\u6BDB\u8338\u8338\u7684\u5C3E\u5DF4\u662F\u957F\u5BFF\u7684\u8C61\u5F81\uFF0C\u5728\u8001\u5E74\u4EBA\u7FA4\u4E2D\u975E\u5E38\u53D7\u6B22\u8FCE\u3002\u636E\u8BF4\u5B83\u53EF\u4EE5\u7528\u5C3E\u5DF4\u5728\u6C34\u91CC\u6E38\u6CF3\u3002",
    [7, 8, 9]
  ],
  [
    9,
    "\u6C34\u7BAD\u9F9F",
    "Blastoise",
    ["Water"],
    [79, 83, 100, 85, 105, 78],
    1.6,
    85.5,
    "\u6FC0\u6D41 (Torrent)",
    "\u58F3\u4E0A\u7684\u4E24\u95E8\u6C34\u70AE\u80FD\u5C04\u51FA\u6781\u5177\u7834\u574F\u529B\u7684\u6C34\u67F1\u3002\u5176\u5A01\u529B\u4E4B\u5927\uFF0C\u751A\u81F3\u80FD\u8D2F\u7A7F\u575A\u56FA\u7684\u94C1\u677F\u3002",
    [7, 8, 9]
  ],
  [
    10,
    "\u7EFF\u6BDB\u866B",
    "Caterpie",
    ["Bug"],
    [45, 30, 35, 20, 20, 45],
    0.3,
    2.9,
    "\u9CDE\u7C89 (Shield Dust)",
    "\u89E6\u624B\u4F1A\u6563\u53D1\u51FA\u5F3A\u70C8\u7684\u6076\u81ED\u7528\u6765\u9A71\u9010\u654C\u4EBA\u3002\u5B83\u7684\u811A\u975E\u5E38\u77ED\uFF0C\u5373\u4F7F\u5728\u503E\u659C\u7684\u5899\u4E0A\u4E5F\u80FD\u5982\u5C65\u5E73\u5730\u3002",
    [10, 11, 12]
  ],
  [
    11,
    "\u94C1\u7532\u86F9",
    "Metapod",
    ["Bug"],
    [50, 20, 55, 25, 25, 30],
    0.7,
    9.9,
    "\u8715\u76AE (Shed Skin)",
    "\u867D\u7136\u5B83\u7684\u58F3\u975E\u5E38\u575A\u786C\uFF0C\u4F46\u91CC\u9762\u7684\u8EAB\u4F53\u5374\u5F88\u8F6F\u3002\u5B83\u9759\u6B62\u4E0D\u52A8\u662F\u4E3A\u4E86\u5728\u58F3\u5185\u4E3A\u63A5\u4E0B\u6765\u7684\u8FDB\u5316\u505A\u51C6\u5907\u3002",
    [10, 11, 12]
  ],
  [
    12,
    "\u5DF4\u5927\u8776",
    "Butterfree",
    ["Bug", "Flying"],
    [60, 45, 50, 90, 80, 70],
    1.1,
    32,
    "\u590D\u773C (Compound Eyes)",
    "\u975E\u5E38\u559C\u6B22\u6536\u96C6\u82B1\u871C\u3002\u5B83\u7684\u7FC5\u8180\u4E0A\u6D82\u6EE1\u4E86\u5267\u6BD2\u7684\u9CDE\u7C89\uFF0C\u5982\u679C\u5B83\u5728\u7A7A\u4E2D\u5267\u70C8\u6296\u52A8\u7FC5\u8180\uFF0C\u9CDE\u7C89\u5C31\u4F1A\u968F\u98CE\u98D8\u6563\u3002",
    [10, 11, 12]
  ],
  [
    13,
    "\u72EC\u89D2\u866B",
    "Weedle",
    ["Bug", "Poison"],
    [40, 35, 30, 20, 20, 50],
    0.3,
    3.2,
    "\u9CDE\u7C89 (Shield Dust)",
    "\u5934\u4E0A\u7684\u5C16\u523A\u542B\u6709\u5267\u6BD2\u3002\u5B83\u7684\u8EAB\u4F53\u975E\u5E38\u9C9C\u8273\uFF0C\u7528\u6765\u8B66\u544A\u6355\u98DF\u8005\u5B83\u662F\u6709\u6BD2\u7684\u3002\u6BCF\u5929\u90FD\u4F1A\u5403\u6389\u5927\u91CF\u7684\u6811\u53F6\u3002",
    [13, 14, 15]
  ],
  [
    14,
    "\u94C1\u58F3\u86F9",
    "Kakuna",
    ["Bug", "Poison"],
    [45, 25, 50, 25, 25, 35],
    0.6,
    10,
    "\u8715\u76AE (Shed Skin)",
    "\u51E0\u4E4E\u65E0\u6CD5\u79FB\u52A8\uFF0C\u53EA\u80FD\u6302\u5728\u6811\u679D\u4E0A\u9ED8\u9ED8\u7B49\u5F85\u8FDB\u5316\u3002\u4F46\u662F\u5982\u679C\u53D7\u5230\u653B\u51FB\uFF0C\u5B83\u4F1A\u628A\u5916\u58F3\u786C\u5316\u6765\u4FDD\u62A4\u81EA\u5DF1\u3002",
    [13, 14, 15]
  ],
  [
    15,
    "\u5927\u9488\u8702",
    "Beedrill",
    ["Bug", "Poison"],
    [65, 90, 40, 45, 80, 75],
    1,
    29.5,
    "\u866B\u4E4B\u9884\u611F (Swarm)",
    "\u53CC\u811A\u548C\u5C3E\u5DF4\u4E0A\u5171\u6709\u4E09\u6839\u6BD2\u9488\u3002\u4F1A\u4EE5\u6781\u9AD8\u7684\u901F\u5EA6\u98DE\u5411\u654C\u4EBA\u8FDB\u884C\u731B\u70C8\u653B\u51FB\u3002\u9886\u5730\u610F\u8BC6\u6781\u5F3A\u3002",
    [13, 14, 15]
  ],
  [
    16,
    "\u6CE2\u6CE2",
    "Pidgey",
    ["Normal", "Flying"],
    [40, 45, 40, 35, 35, 56],
    0.3,
    1.8,
    "\u9510\u5229\u76EE\u5149 (Keen Eye)",
    "\u6027\u683C\u975E\u5E38\u6E29\u987A\uFF0C\u901A\u5E38\u9690\u85CF\u5728\u8349\u4E1B\u4E2D\u3002\u5982\u679C\u53D7\u5230\u654C\u4EBA\u7684\u88AD\u51FB\uFF0C\u5B83\u4F1A\u901A\u8FC7\u62CD\u6253\u7FC5\u8180\u626C\u8D77\u6C99\u5C18\u6765\u8131\u8EAB\u3002",
    [16, 17, 18]
  ],
  [
    17,
    "\u6BD4\u6BD4\u9E1F",
    "Pidgeotto",
    ["Normal", "Flying"],
    [63, 60, 55, 50, 50, 71],
    1.1,
    30,
    "\u9510\u5229\u76EE\u5149 (Keen Eye)",
    "\u62E5\u6709\u5BBD\u9614\u7684\u9886\u5730\uFF0C\u5728\u5929\u7A7A\u4E2D\u76D8\u65CB\u5BFB\u627E\u98DF\u7269\u3002\u5B83\u6781\u5176\u654F\u9510\u7684\u89C6\u529B\u80FD\u8BA9\u5B83\u5728100\u7C73\u7684\u9AD8\u7A7A\u770B\u6E05\u730E\u7269\u7684\u52A8\u5411\u3002",
    [16, 17, 18]
  ],
  [
    18,
    "\u5927\u6BD4\u9E1F",
    "Pidgeot",
    ["Normal", "Flying"],
    [83, 80, 75, 70, 70, 101],
    1.5,
    39.5,
    "\u9510\u5229\u76EE\u5149 (Keen Eye)",
    "\u5F20\u5F00\u7F8E\u4E3D\u7684\u7FBD\u6BDB\u5A01\u5413\u654C\u4EBA\u3002\u5B83\u53EF\u4EE5\u75282\u9A6C\u8D6B\u7684\u901F\u5EA6\u5728\u5929\u7A7A\u4E2D\u7FF1\u7FD4\uFF0C\u5176\u62CD\u6253\u7FC5\u8180\u80FD\u5377\u8D77\u731B\u70C8\u7684\u98D3\u98CE\u3002",
    [16, 17, 18]
  ],
  [
    19,
    "\u5C0F\u62C9\u8FBE",
    "Rattata",
    ["Normal"],
    [30, 56, 35, 25, 35, 72],
    0.3,
    3.5,
    "\u9003\u8DD1 (Run Away)",
    "\u751F\u547D\u529B\u6781\u5176\u987D\u5F3A\uFF0C\u53EF\u4EE5\u5728\u4EFB\u4F55\u6076\u52A3\u7684\u73AF\u5883\u4E2D\u751F\u5B58\u5E76\u5FEB\u901F\u7E41\u884D\u3002\u5B83\u7684\u95E8\u7259\u5728\u4E00\u751F\u4E2D\u90FD\u4F1A\u4E0D\u65AD\u751F\u957F\uFF0C\u6240\u4EE5\u9700\u8981\u4E0D\u505C\u5543\u54AC\u3002",
    [19, 20]
  ],
  [
    20,
    "\u62C9\u8FBE",
    "Raticate",
    ["Normal"],
    [55, 81, 60, 50, 70, 97],
    0.7,
    18.5,
    "\u9003\u8DD1 (Run Away)",
    "\u540E\u811A\u4E0A\u957F\u6709\u5C0F\u8E7C\uFF0C\u80FD\u591F\u5728\u6CB3\u91CC\u6E38\u6CF3\u3002\u5B83\u90A3\u575A\u786C\u7684\u95E8\u7259\u53EF\u4EE5\u54AC\u7A7F\u6C34\u6CE5\u5899\uFF0C\u6781\u5176\u51F6\u731B\u3002",
    [19, 20]
  ],
  [
    25,
    "\u76AE\u5361\u4E18",
    "Pikachu",
    ["Electric"],
    [35, 55, 40, 50, 50, 90],
    0.4,
    6,
    "\u9759\u7535 (Static)",
    "\u8138\u988A\u4E0A\u6709\u7EA2\u8272\u7684\u7535\u529B\u888B\uFF0C\u7528\u6765\u50A8\u5B58\u7535\u529B\u3002\u5982\u679C\u60F9\u5B83\u751F\u6C14\uFF0C\u5B83\u4F1A\u4E00\u6B21\u6027\u91CA\u653E\u51FA\u5927\u91CF\u7684\u7535\u6D41\u8FDB\u884C\u7535\u51FB\u3002",
    [25, 26]
  ],
  [
    26,
    "\u96F7\u4E18",
    "Raichu",
    ["Electric"],
    [60, 90, 55, 90, 80, 110],
    0.8,
    30,
    "\u9759\u7535 (Static)",
    "\u957F\u5C3E\u5DF4\u5C31\u50CF\u662F\u63A5\u5730\u7EBF\uFF0C\u80FD\u628A\u8EAB\u4F53\u91CC\u591A\u4F59\u7684\u7535\u8377\u5BFC\u5165\u5927\u5730\u3002\u5982\u679C\u5B83\u4F53\u5185\u7535\u91CF\u8FC7\u5927\uFF0C\u5B83\u7684\u6027\u683C\u4F1A\u53D8\u5F97\u6781\u5177\u4FB5\u7565\u6027\u3002",
    [25, 26]
  ],
  [
    37,
    "\u516D\u5C3E",
    "Vulpix",
    ["Fire"],
    [38, 41, 40, 50, 65, 65],
    0.6,
    9.9,
    "\u5F15\u706B (Flash Fire)",
    "\u51FA\u751F\u65F6\u53EA\u6709\u4E00\u6761\u767D\u8272\u7684\u5C3E\u5DF4\uFF0C\u968F\u7740\u5B83\u6162\u6162\u957F\u5927\uFF0C\u5C3E\u5DF4\u4F1A\u5206\u88C2\u6210\u516D\u6761\u7F8E\u4E3D\u7684\u6A59\u8272\u5C3E\u5DF4\u3002\u80FD\u63A7\u5236\u4E00\u56E2\u56E2\u9B3C\u706B\u3002",
    [37, 38]
  ],
  [
    38,
    "\u4E5D\u5C3E",
    "Ninetales",
    ["Fire"],
    [73, 76, 75, 81, 100, 100],
    1.1,
    19.9,
    "\u5F15\u706B (Flash Fire)",
    "\u636E\u8BF4\u5B83\u7684\u4E5D\u6761\u5C3E\u5DF4\u5206\u522B\u4EE3\u8868\u7740\u4E0D\u540C\u7684\u795E\u5723\u529B\u91CF\uFF0C\u62E5\u6709\u5343\u5E74\u7684\u5BFF\u547D\u3002\u5B83\u7684\u773C\u775B\u91CC\u95EA\u70C1\u7740\u7EA2\u8272\u7684\u8BE1\u5F02\u5149\u8292\u3002",
    [37, 38]
  ],
  [
    39,
    "\u80D6\u4E01",
    "Jigglypuff",
    ["Normal", "Fairy"],
    [115, 45, 20, 45, 25, 20],
    0.5,
    5.5,
    "\u597D\u80DC (Competitive)",
    "\u7528\u5B83\u90A3\u53CC\u5706\u6E9C\u6E9C\u7684\u5927\u773C\u775B\u770B\u7740\u5BF9\u624B\uFF0C\u5E76\u5531\u8D77\u8BA9\u4EBA\u660F\u660F\u6B32\u7761\u7684\u60A0\u626C\u50AC\u7720\u66F2\u3002\u5B83\u7684\u80BA\u6D3B\u91CF\u6781\u5176\u60CA\u4EBA\u3002",
    [39, 40]
  ],
  [
    40,
    "\u80D6\u53EF\u4E01",
    "Wigglytuff",
    ["Normal", "Fairy"],
    [140, 70, 45, 85, 50, 45],
    1,
    12,
    "\u597D\u80DC (Competitive)",
    "\u8EAB\u4F53\u5C31\u50CF\u6C14\u7403\u4E00\u6837\u5145\u6EE1\u5F39\u6027\u3002\u5982\u679C\u5438\u5165\u7A7A\u6C14\u81A8\u80C0\u8D77\u6765\uFF0C\u5B83\u80FD\u5C06\u81EA\u5DF1\u53D8\u5927\u597D\u51E0\u500D\uFF0C\u624B\u611F\u6781\u5176\u8212\u9002\u67D4\u987A\u3002",
    [39, 40]
  ],
  [
    54,
    "\u53EF\u8FBE\u9E2D",
    "Psyduck",
    ["Water"],
    [50, 52, 48, 65, 50, 55],
    0.8,
    19.6,
    "\u6E7F\u6C14 (Damp)",
    "\u7ECF\u5E38\u7531\u4E8E\u65E0\u6CD5\u63A7\u5236\u4F53\u5185\u7684\u795E\u5947\u5FF5\u529B\u800C\u611F\u5230\u5934\u75DB\u3002\u5F53\u5B83\u7684\u5934\u75DB\u8FBE\u5230\u6781\u81F4\u65F6\uFF0C\u4F1A\u65E0\u610F\u8BC6\u5730\u91CA\u653E\u51FA\u6781\u5176\u5F3A\u5927\u7684\u8D85\u80FD\u529B\u3002",
    [54, 55]
  ],
  [
    55,
    "\u54E5\u8FBE\u9E2D",
    "Golduck",
    ["Water"],
    [80, 82, 78, 95, 80, 85],
    1.7,
    76.6,
    "\u6E7F\u6C14 (Damp)",
    "\u624B\u811A\u90FD\u957F\u6709\u5BBD\u5927\u7684\u8E7C\uFF0C\u6E38\u901F\u6781\u5FEB\u3002\u5F53\u989D\u5934\u4E0A\u7684\u7EA2\u8272\u5706\u73E0\u95EA\u70C1\u5149\u8292\u65F6\uFF0C\u4EE3\u8868\u5B83\u6B63\u5728\u4F7F\u7528\u795E\u5723\u7684\u8D85\u80FD\u529B\u3002",
    [54, 55]
  ],
  [
    58,
    "\u5361\u8482\u72D7",
    "Growlithe",
    ["Fire"],
    [55, 70, 45, 70, 50, 60],
    0.7,
    19,
    "\u5A01\u5413 (Intimidate)",
    "\u6027\u683C\u975E\u5E38\u5FE0\u8BDA\u8BDA\u5B9E\u3002\u5982\u679C\u542C\u5230\u4E3B\u4EBA\u7684\u547D\u4EE4\uFF0C\u5B83\u5373\u4F7F\u9762\u5BF9\u518D\u5F3A\u5927\u7684\u5BF9\u624B\u4E5F\u7EDD\u4E0D\u9000\u7F29\uFF0C\u5177\u6709\u6781\u5F3A\u7684\u9886\u5730\u610F\u8BC6\u3002",
    [58, 59]
  ],
  [
    59,
    "\u98CE\u901F\u72D7",
    "Arcanine",
    ["Fire"],
    [90, 110, 80, 100, 80, 95],
    1.9,
    155,
    "\u5A01\u5413 (Intimidate)",
    "\u4ECE\u53E4\u81F3\u4ECA\u5C31\u4F5C\u4E3A\u4F20\u8BF4\u4E2D\u7684\u5B9D\u53EF\u68A6\u800C\u88AB\u4EBA\u4EEC\u6240\u5D07\u62DC\u3002\u5B83\u5728\u8349\u539F\u4E0A\u8F7B\u76C8\u98DE\u5954\u7684\u8EAB\u59FF\u8BA9\u65E0\u6570\u4EBA\u4E3A\u4E4B\u9676\u9189\u3002",
    [58, 59]
  ],
  [
    63,
    "\u51EF\u897F",
    "Abra",
    ["Psychic"],
    [25, 20, 15, 105, 55, 90],
    0.9,
    19.5,
    "\u540C\u6B65 (Synchronize)",
    "\u6BCF\u5929\u90FD\u8981\u7761\u4E0A18\u4E2A\u5C0F\u65F6\u3002\u5373\u4F7F\u5728\u7761\u68A6\u4E2D\uFF0C\u5B83\u4E5F\u80FD\u901A\u8FC7\u8BFB\u53D6\u5FC3\u7535\u611F\u5E94\uFF0C\u5728\u5371\u9669\u4E34\u8FD1\u7684\u4E00\u77AC\u95F4\u4F7F\u7528\u77AC\u95F4\u79FB\u52A8\u3002",
    [63, 64, 65]
  ],
  [
    64,
    "\u52C7\u57FA\u62C9",
    "Kadabra",
    ["Psychic"],
    [40, 35, 30, 120, 70, 105],
    1.3,
    56.5,
    "\u540C\u6B65 (Synchronize)",
    "\u5B83\u7684\u8EAB\u4F53\u4F1A\u53D1\u5C04\u51FA\u5F3A\u70C8\u7684\u963F\u5C14\u6CD5\u7535\u78C1\u6CE2\u3002\u989D\u5934\u4E0A\u7684\u7EA2\u8272\u4E94\u89D2\u661F\u6807\u5FD7\u80FD\u589E\u5F3A\u5B83\u7684\u8D85\u80FD\u529B\uFF0C\u624B\u4E0A\u63E1\u7740\u4E00\u628A\u94F6\u52FA\u3002",
    [63, 64, 65]
  ],
  [
    65,
    "\u80E1\u5730",
    "Alakazam",
    ["Psychic"],
    [55, 50, 45, 135, 95, 120],
    1.5,
    48,
    "\u540C\u6B65 (Synchronize)",
    "\u636E\u8BF4\u5B83\u7684\u8111\u7EC6\u80DE\u4F1A\u5728\u4E00\u751F\u4E2D\u65E0\u9650\u5206\u88C2\uFF0C\u56E0\u6B64\u5B83\u7684IQ\u9AD8\u8FBE5000\u3002\u80FD\u591F\u8BB0\u4F4F\u4E16\u754C\u4E0A\u53D1\u751F\u7684\u6240\u6709\u4E8B\u60C5\u3002",
    [63, 64, 65]
  ],
  [
    66,
    "\u8155\u529B",
    "Machop",
    ["Fighting"],
    [70, 80, 50, 35, 35, 35],
    0.8,
    19.5,
    "\u6BC5\u529B (Guts)",
    "\u5168\u8EAB\u4E0A\u4E0B\u90FD\u662F\u575A\u786C\u7684\u808C\u8089\u3002\u867D\u7136\u4E2A\u5B50\u5F88\u5C0F\uFF0C\u4F46\u662F\u5B83\u7684\u529B\u91CF\u5DE8\u5927\uFF0C\u80FD\u8F7B\u677E\u4E3E\u8D77100\u4E2A\u666E\u901A\u6210\u5E74\u4EBA\u3002",
    [66, 67, 68]
  ],
  [
    67,
    "\u8C6A\u529B",
    "Machoke",
    ["Fighting"],
    [80, 100, 70, 50, 60, 45],
    1.5,
    70.5,
    "\u6BC5\u529B (Guts)",
    "\u5F3A\u5065\u7684\u8EAF\u4F53\u6C38\u8FDC\u4E0D\u77E5\u9053\u75B2\u5026\u3002\u4E3A\u4E86\u6291\u5236\u8FC7\u4E8E\u5F3A\u5927\u7684\u529B\u91CF\uFF0C\u5B83\u8170\u95F4\u6234\u7740\u4E00\u6761\u6C89\u91CD\u7684\u9650\u5236\u51A0\u519B\u8170\u5E26\u3002",
    [66, 67, 68]
  ],
  [
    68,
    "\u602A\u529B",
    "Machamp",
    ["Fighting"],
    [90, 130, 80, 65, 85, 55],
    1.6,
    130,
    "\u6BC5\u529B (Guts)",
    "\u957F\u6709\u56DB\u53EA\u808C\u8089\u53D1\u8FBE\u7684\u624B\u81C2\u3002\u80FD\u57282\u79D2\u949F\u5185\u6325\u51FA1000\u62F3\u3002\u4E00\u5DF4\u638C\u5C31\u80FD\u62CD\u98DE\u4E00\u8F86\u91CD\u578B\u5361\u8F66\u3002",
    [66, 67, 68]
  ],
  [
    92,
    "\u9B3C\u65AF",
    "Gastly",
    ["Ghost", "Poison"],
    [30, 35, 30, 100, 35, 80],
    1.3,
    0.1,
    "\u98D8\u6D6E (Levitate)",
    "\u7531\u7A00\u8584\u7684\u6C14\u4F53\u7EC4\u6210\u7684\u5B9D\u53EF\u68A6\u3002\u5982\u679C\u88AB\u5B83\u90A3\u6709\u6BD2\u7684\u6C14\u4F53\u8EAB\u4F53\u5305\u88F9\u4F4F\uFF0C\u4EFB\u4F55\u4EBA\u90FD\u4F1A\u5728\u77AC\u95F4\u9677\u5165\u660F\u8FF7\u3002",
    [92, 93, 94]
  ],
  [
    93,
    "\u9B3C\u65AF\u901A",
    "Haunter",
    ["Ghost", "Poison"],
    [45, 50, 45, 115, 55, 95],
    1.6,
    0.1,
    "\u98D8\u6D6E (Levitate)",
    "\u559C\u6B22\u6F5C\u4F0F\u5728\u9ED1\u6697\u7684\u5899\u58C1\u91CC\u3002\u636E\u8BF4\u5982\u679C\u88AB\u5B83\u90A3\u6C14\u4F53\u7EC4\u6210\u7684\u624B\u820C\u5934\u8214\u5230\uFF0C\u8EAB\u4F53\u5C31\u4F1A\u6B62\u4E0D\u4F4F\u5730\u98A4\u6296\u76F4\u81F3\u6B7B\u4EA1\u3002",
    [92, 93, 94]
  ],
  [
    94,
    "\u803F\u9B3C",
    "Gengar",
    ["Ghost", "Poison"],
    [60, 65, 60, 130, 75, 110],
    1.5,
    40.5,
    "\u8BC5\u5492\u4E4B\u8EAF (Cursed Body)",
    "\u4F1A\u5728\u6DF1\u591C\u6F5C\u5165\u4EBA\u4EEC\u7684\u5F71\u5B50\u4E2D\uFF0C\u901A\u8FC7\u7A83\u53D6\u4EBA\u4F53\u6E29\u6765\u6076\u4F5C\u5267\u3002\u5982\u679C\u4F60\u7A81\u7136\u611F\u5230\u4E00\u9635\u51C9\u610F\uFF0C\u90A3\u803F\u9B3C\u4E00\u5B9A\u5C31\u5728\u9644\u8FD1\u3002",
    [92, 93, 94]
  ],
  [
    95,
    "\u5927\u5CA9\u86C7",
    "Onix",
    ["Rock", "Ground"],
    [35, 45, 160, 30, 45, 70],
    8.8,
    210,
    "\u7ED3\u5B9E (Sturdy)",
    "\u8EAB\u4F53\u7531\u8BB8\u591A\u5DE8\u5927\u7684\u5CA9\u77F3\u8FDE\u63A5\u800C\u6210\u3002\u5728\u5730\u4E0B\u6316\u6398\u96A7\u9053\u65F6\uFF0C\u5B83\u7684\u5927\u8111\u888B\u4F1A\u9AD8\u901F\u65CB\u8F6C\uFF0C\u5E76\u53D1\u51FA\u6C89\u95F7\u7684\u8F70\u9E23\u58F0\u3002",
    [95]
  ],
  [
    129,
    "\u9CA4\u9C7C\u738B",
    "Magikarp",
    ["Water"],
    [20, 10, 55, 15, 20, 80],
    0.9,
    10,
    "\u60A0\u6E38\u81EA\u5982 (Swift Swim)",
    "\u529B\u91CF\u548C\u901F\u5EA6\u90FD\u6781\u5176\u5F31\u5C0F\uFF0C\u88AB\u79F0\u4E3A\u4E16\u754C\u4E0A\u6700\u5F31\u7684\u5B9D\u53EF\u68A6\u3002\u9664\u4E86\u6C34\u82B1\u6E85\u8DC3\u4E4B\u5916\u4EC0\u4E48\u90FD\u4E0D\u4F1A\uFF0C\u4F46\u4E5F\u6781\u5176\u987D\u5F3A\u3002",
    [129, 130]
  ],
  [
    130,
    "\u66B4\u9CA4\u9F99",
    "Gyarados",
    ["Water", "Flying"],
    [95, 125, 79, 60, 100, 81],
    6.5,
    235,
    "\u5A01\u5413 (Intimidate)",
    "\u6027\u683C\u6781\u5176\u6B8B\u66B4\u3002\u4E00\u65E6\u8FDB\u5165\u6124\u6012\u72B6\u6001\uFF0C\u5B83\u4F1A\u4E0D\u65AD\u55B7\u51FA\u7834\u574F\u5149\u7EBF\uFF0C\u5C06\u5468\u56F4\u7684\u4E00\u5207\u5937\u4E3A\u5E73\u5730\uFF0C\u76F4\u5230\u6012\u706B\u7184\u706D\u3002",
    [129, 130]
  ],
  [
    131,
    "\u62C9\u666E\u62C9\u65AF",
    "Lapras",
    ["Water", "Ice"],
    [130, 85, 80, 85, 95, 60],
    2.5,
    220,
    "\u50A8\u6C34 (Water Absorb)",
    "\u667A\u5546\u6781\u9AD8\uFF0C\u80FD\u591F\u542C\u61C2\u4EBA\u7C7B\u7684\u8BED\u8A00\u3002\u975E\u5E38\u559C\u6B22\u8F7D\u7740\u4EBA\u4EEC\u5728\u6D77\u4E0A\u822A\u884C\u3002\u6709\u7740\u6781\u5176\u6E29\u67D4\u7F8E\u4E3D\u7684\u6B4C\u58F0\u3002",
    [131]
  ],
  [
    132,
    "\u767E\u53D8\u602A",
    "Ditto",
    ["Normal"],
    [48, 48, 48, 48, 48, 48],
    0.3,
    4,
    "\u67D4\u8F6F (Limber)",
    "\u80FD\u91CD\u65B0\u7EC4\u5408\u81EA\u5DF1\u7684\u7EC6\u80DE\u7ED3\u6784\uFF0C\u5C06\u81EA\u5DF1\u5B8C\u7F8E\u5730\u91CD\u5851\u6210\u773C\u524D\u6240\u770B\u5230\u7684\u4EFB\u4F55\u7269\u4F53\u7684\u6A21\u6837\u3002",
    [132]
  ],
  [
    133,
    "\u4F0A\u5E03",
    "Eevee",
    ["Normal"],
    [55, 55, 50, 45, 65, 55],
    0.3,
    6.5,
    "\u9002\u5E94\u529B (Adaptability)",
    "\u57FA\u56E0\u6781\u5176\u4E0D\u7A33\u5B9A\uFF0C\u8574\u542B\u7740\u65E0\u9650\u7684\u53EF\u80FD\u3002\u53D7\u5230\u5468\u56F4\u73AF\u5883\u548C\u8F90\u5C04\u7684\u5F71\u54CD\uFF0C\u80FD\u8FDB\u5316\u6210\u5404\u79CD\u4E0D\u540C\u5C5E\u6027\u7684\u5B9D\u53EF\u68A6\u3002",
    [133, 134, 135, 136]
  ],
  [
    134,
    "\u6C34\u4F0A\u5E03",
    "Vaporeon",
    ["Water"],
    [130, 65, 60, 110, 95, 65],
    1,
    29,
    "\u50A8\u6C34 (Water Absorb)",
    "\u7EC6\u80DE\u7ED3\u6784\u4E0E\u6C34\u5206\u5206\u5B50\u975E\u5E38\u76F8\u4F3C\u3002\u5982\u679C\u5B83\u9759\u9759\u878D\u5165\u6C34\u4E2D\uFF0C\u5B83\u7684\u8EAB\u4F53\u5C31\u4F1A\u53D8\u5F97\u5B8C\u5168\u900F\u660E\u4E0D\u53EF\u89C1\u3002",
    [133, 134]
  ],
  [
    135,
    "\u96F7\u4F0A\u5E03",
    "Jolteon",
    ["Electric"],
    [65, 65, 60, 110, 95, 130],
    0.8,
    24.5,
    "\u84C4\u7535 (Volt Absorb)",
    "\u4F53\u5185\u7684\u7EC6\u80DE\u80FD\u4EA7\u751F\u5FAE\u5F31\u7684\u9759\u7535\uFF0C\u5E76\u901A\u8FC7\u5012\u7ACB\u5168\u8EAB\u950B\u5229\u7684\u9488\u6BDB\u5C06\u5176\u6C47\u805A\u6210\u5F3A\u70C8\u7684\u96F7\u7535\u3002\u901F\u5EA6\u6781\u5FEB\u3002",
    [133, 135]
  ],
  [
    136,
    "\u706B\u4F0A\u5E03",
    "Flareon",
    ["Fire"],
    [65, 130, 60, 95, 110, 65],
    0.9,
    25,
    "\u5F15\u706B (Flash Fire)",
    "\u5C06\u5438\u5165\u7684\u7A7A\u6C14\u5728\u4F53\u5185\u7684\u706B\u7130\u888B\u4E2D\u52A0\u70ED\uFF0C\u80FD\u55B7\u5410\u51FA\u8D85\u8FC71700\u5EA6\u7684\u718A\u718A\u70C8\u706B\u3002\u8EAB\u4F53\u6BDB\u8338\u8338\u7684\u5341\u5206\u6E29\u6696\u3002",
    [133, 136]
  ],
  [
    143,
    "\u5361\u6BD4\u517D",
    "Snorlax",
    ["Normal"],
    [160, 110, 65, 65, 110, 30],
    2.1,
    460,
    "\u514D\u75AB (Immunity)",
    "\u6BCF\u5929\u4E0D\u5403\u4E0B400\u516C\u65A4\u7684\u98DF\u7269\u5C31\u4E0D\u4F1A\u5403\u9971\u3002\u5403\u9971\u4E86\u5C31\u4F1A\u7ACB\u523B\u7761\u89C9\u3002\u5B83\u7684\u80C3\u9178\u6781\u5176\u5F3A\u5927\uFF0C\u8FDE\u9709\u70C2\u7684\u5783\u573E\u90FD\u80FD\u6D88\u5316\u3002",
    [143]
  ],
  [
    144,
    "\u6025\u51BB\u9E1F",
    "Articuno",
    ["Ice", "Flying"],
    [90, 85, 100, 95, 125, 85],
    1.7,
    55.4,
    "\u538B\u8FEB\u611F (Pressure)",
    "\u4F20\u8BF4\u4E2D\u7684\u9E1F\u5B9D\u53EF\u68A6\u3002\u636E\u8BF4\u5B83\u90A3\u534A\u900F\u660E\u7684\u5BD2\u51B0\u7FBD\u7FFC\u62CD\u6253\u7A7A\u6C14\u65F6\uFF0C\u80FD\u5C06\u5468\u56F4\u7684\u4E00\u5207\u51BB\u7ED3\u6210\u51B0\u3002",
    [144]
  ],
  [
    145,
    "\u95EA\u7535\u9E1F",
    "Zapdos",
    ["Electric", "Flying"],
    [90, 90, 85, 125, 90, 100],
    1.6,
    52.6,
    "\u538B\u8FEB\u611F (Pressure)",
    "\u4F20\u8BF4\u4E2D\u7684\u9E1F\u5B9D\u53EF\u68A6\u3002\u4F4F\u5728\u5BC6\u5E03\u7684\u96F7\u4E91\u4E4B\u4E2D\u3002\u5728\u98DE\u7FD4\u65F6\u4F1A\u53D1\u51FA\u9707\u8033\u6B32\u804B\u7684\u96F7\u9E23\u58F0\uFF0C\u80FD\u81EA\u7531\u63A7\u5236\u95EA\u7535\u3002",
    [145]
  ],
  [
    146,
    "\u706B\u7130\u9E1F",
    "Moltres",
    ["Fire", "Flying"],
    [90, 100, 90, 125, 85, 90],
    2,
    60,
    "\u538B\u8FEB\u611F (Pressure)",
    "\u4F20\u8BF4\u4E2D\u7684\u9E1F\u5B9D\u53EF\u68A6\u3002\u636E\u8BF4\u5F53\u5B83\u62CD\u6253\u7FC5\u8180\u65F6\uFF0C\u4F1A\u6D12\u4E0B\u65E0\u6570\u718A\u718A\u71C3\u70E7\u7684\u706B\u661F\uFF0C\u5C06\u591C\u7A7A\u7167\u5F97\u5982\u540C\u767D\u663C\u3002",
    [146]
  ],
  [
    147,
    "\u8FF7\u4F60\u9F99",
    "Dratini",
    ["Dragon"],
    [41, 64, 45, 50, 50, 50],
    1.8,
    3.3,
    "\u8715\u76AE (Shed Skin)",
    "\u5728\u4E00\u751F\u4E2D\u4F1A\u4E0D\u65AD\u8131\u76AE\u6210\u957F\u3002\u7531\u4E8E\u6570\u91CF\u7A00\u5C11\uFF0C\u66FE\u957F\u5E74\u88AB\u8BA4\u4E3A\u53EA\u662F\u4E00\u4E2A\u865A\u65E0\u7F25\u7F08\u7684\u4F20\u8BF4\u3002",
    [147, 148, 149]
  ],
  [
    148,
    "\u54C8\u514B\u9F99",
    "Dragonair",
    ["Dragon"],
    [61, 84, 65, 70, 70, 70],
    4,
    16.5,
    "\u8715\u76AE (Shed Skin)",
    "\u8EAB\u4E0A\u6563\u53D1\u7740\u795E\u5723\u7684\u7075\u6C14\u3002\u636E\u8BF4\u5982\u679C\u5B83\u5168\u8EAB\u95EA\u70C1\u5FAE\u5149\uFF0C\u5C31\u80FD\u77AC\u95F4\u6539\u53D8\u5468\u56F4\u7684\u5929\u6C14\u72B6\u6001\u3002",
    [147, 148, 149]
  ],
  [
    149,
    "\u5FEB\u9F99",
    "Dragonite",
    ["Dragon", "Flying"],
    [91, 134, 95, 100, 100, 80],
    2.2,
    210,
    "\u7CBE\u795E\u529B (Inner Focus)",
    "\u667A\u5546\u80FD\u591F\u4E0E\u4EBA\u7C7B\u76F8\u5AB2\u7F8E\u3002\u867D\u7136\u4F53\u578B\u5E9E\u5927\uFF0C\u4F46\u53EA\u970016\u5C0F\u65F6\u5C31\u80FD\u73AF\u7ED5\u5730\u7403\u98DE\u884C\u4E00\u5708\uFF0C\u7ECF\u5E38\u8425\u6551\u6D77\u4E0A\u9047\u96BE\u7684\u4EBA\u3002",
    [147, 149]
  ],
  [
    150,
    "\u8D85\u68A6",
    "Mewtwo",
    ["Psychic"],
    [106, 110, 90, 154, 90, 130],
    2,
    122,
    "\u538B\u8FEB\u611F (Pressure)",
    "\u79D1\u5B66\u5BB6\u901A\u8FC7\u91CD\u7EC4\u68A6\u5E7B\u7684\u57FA\u56E0\uFF0C\u7ECF\u5386\u4E86\u65E0\u6570\u6B21\u6B8B\u9177\u5B9E\u9A8C\u800C\u521B\u9020\u51FA\u7684\u68A6\u5E7B\u5B9D\u53EF\u68A6\u3002\u5176\u6218\u6597\u529B\u51A0\u7EDD\u6240\u6709\u5B9D\u53EF\u68A6\u3002",
    [150]
  ],
  [
    151,
    "\u68A6\u5E7B",
    "Mew",
    ["Psychic"],
    [100, 100, 100, 100, 100, 100],
    0.4,
    4,
    "\u540C\u6B65 (Synchronize)",
    "\u636E\u8BF4\u5B83\u62E5\u6709\u6240\u6709\u5B9D\u53EF\u68A6\u7684\u57FA\u56E0\uFF0C\u56E0\u6B64\u80FD\u5B66\u4F1A\u4E16\u754C\u4E0A\u6240\u6709\u7684\u62DB\u5F0F\u3002\u53EA\u6709\u5FC3\u7075\u7EAF\u6D01\u7684\u4EBA\u624D\u80FD\u4E00\u7779\u5176\u98CE\u91C7\u3002",
    [151]
  ]
];
var GEN1_REMAINING_POKEMON_MAP = {
  21: { name: "\u70C8\u96C0", nameEn: "Spearow", types: ["Normal", "Flying"], stats: [40, 60, 30, 31, 31, 70], h: 0.3, w: 2, ab: "\u9510\u5229\u76EE\u5149", desc: "\u5728\u8349\u4E1B\u4E2D\u5BFB\u627E\u6606\u866B\u3002\u4E3A\u4E86\u4FDD\u62A4\u9886\u5730\uFF0C\u5B83\u4F1A\u62CD\u6253\u53CC\u7FFC\u5E76\u53D1\u51FA\u6781\u5176\u9AD8\u4EA2\u5C16\u9510\u7684\u9E23\u53EB\u3002", evo: [21, 22] },
  22: { name: "\u5927\u5634\u96C0", nameEn: "Fearow", types: ["Normal", "Flying"], stats: [65, 90, 65, 61, 61, 100], h: 1.2, w: 38, ab: "\u9510\u5229\u76EE\u5149", desc: "\u62E5\u6709\u5DE8\u5927\u7684\u7FC5\u8180\u548C\u957F\u957F\u7684\u9E1F\u5634\uFF0C\u53EF\u4EE5\u5728\u5929\u7A7A\u4E2D\u4E0D\u4F11\u606F\u98DE\u7FD4\u4E00\u6574\u5929\uFF0C\u6027\u683C\u6781\u5176\u66B4\u70C8\u3002", evo: [21, 22] },
  23: { name: "\u963F\u67CF\u86C7", nameEn: "Ekans", types: ["Poison"], stats: [35, 60, 44, 40, 54, 55], h: 2, w: 6.9, ab: "\u5A01\u5413", desc: "\u5728\u8349\u5730\u4E0A\u6084\u65E0\u58F0\u606F\u5730\u6ED1\u884C\u3002\u4F1A\u541E\u98DF\u9E1F\u5B9D\u53EF\u68A6\u7684\u86CB\u3002\u9047\u5230\u5371\u9669\u65F6\u4F1A\u6447\u52A8\u5C3E\u5DF4\u6050\u5413\u654C\u4EBA\u3002", evo: [23, 24] },
  24: { name: "\u963F\u67CF\u602A", nameEn: "Arbok", types: ["Poison"], stats: [60, 95, 69, 65, 79, 80], h: 3.5, w: 65, ab: "\u5A01\u5413", desc: "\u8179\u90E8\u7684\u6050\u6016\u82B1\u7EB9\u80FD\u591F\u8BA9\u61E6\u5F31\u7684\u5BF9\u624B\u76F4\u63A5\u5413\u5F97\u65E0\u6CD5\u52A8\u5F39\u3002\u5B83\u4F1A\u7528\u957F\u957F\u7684\u8EAB\u4F53\u7D27\u7D27\u7F20\u7ED5\u7A92\u606F\u730E\u7269\u3002", evo: [23, 24] },
  27: { name: "\u7A7F\u5C71\u9F20", nameEn: "Sandshrew", types: ["Ground"], stats: [50, 75, 85, 20, 30, 40], h: 0.6, w: 12, ab: "\u6C99\u9690", desc: "\u5728\u5E72\u65F1\u5C11\u96E8\u7684\u6C99\u5730\u4E0A\u6253\u6D1E\u5C45\u4F4F\u3002\u9047\u5230\u88AD\u51FB\u65F6\u4F1A\u8FC5\u901F\u7F29\u6210\u4E00\u56E2\u575A\u786C\u7684\u7403\u4F53\uFF0C\u5229\u7528\u80CC\u90E8\u62B5\u6321\u4F24\u5BB3\u3002", evo: [27, 28] },
  28: { name: "\u7A7F\u5C71\u738B", nameEn: "Sandslash", types: ["Ground"], stats: [75, 100, 110, 45, 55, 65], h: 1, w: 29.5, ab: "\u6C99\u9690", desc: "\u80CC\u4E0A\u957F\u6EE1\u4E86\u950B\u5229\u7684\u521A\u523A\u3002\u5982\u679C\u9047\u5230\u5F3A\u70C8\u7684\u9707\u52A8\uFF0C\u5B83\u4F1A\u7F29\u6210\u523A\u7403\u5E76\u5728\u5730\u9762\u4E0A\u5FEB\u901F\u7FFB\u6EDA\u8FDB\u884C\u78BE\u538B\u3002", evo: [27, 28] },
  29: { name: "\u5C3C\u591A\u5170", nameEn: "Nidoran\u2640", types: ["Poison"], stats: [55, 47, 52, 40, 40, 41], h: 0.4, w: 7, ab: "\u6BD2\u523A", desc: "\u867D\u7136\u6E29\u987A\uFF0C\u4F46\u5934\u4E0A\u7684\u6BD2\u9488\u6781\u5177\u6740\u4F24\u529B\u3002\u4F53\u578B\u8F83\u5C0F\uFF0C\u654F\u9510\u7684\u8033\u6735\u80FD\u591F\u5BDF\u89C9\u5230\u4EFB\u4F55\u7EC6\u5FAE\u7684\u98CE\u5439\u8349\u52A8\u3002", evo: [29, 30, 31] },
  30: { name: "\u5C3C\u591A\u5A1C", nameEn: "Nidorina", types: ["Poison"], stats: [70, 62, 67, 55, 55, 56], h: 0.8, w: 20, ab: "\u6BD2\u523A", desc: "\u5F53\u4E0E\u540C\u4F34\u5F85\u5728\u4E00\u8D77\u65F6\uFF0C\u5B83\u4F1A\u6536\u56DE\u8EAB\u4E0A\u7684\u523A\u4EE5\u514D\u8BEF\u4F24\u3002\u6027\u683C\u6E29\u548C\uFF0C\u4F46\u5982\u679C\u53D1\u6012\u4F1A\u55B7\u51FA\u5267\u6BD2\u3002", evo: [29, 30, 31] },
  31: { name: "\u5C3C\u591A\u540E", nameEn: "Nidoqueen", types: ["Poison", "Ground"], stats: [90, 92, 87, 75, 85, 76], h: 1.3, w: 60, ab: "\u5F3A\u884C", desc: "\u5168\u8EAB\u4E0A\u4E0B\u8986\u76D6\u7740\u575A\u786C\u7684\u9488\u72B6\u9CDE\u7247\uFF0C\u80FD\u591F\u7528\u5DE8\u5927\u7684\u8EAB\u4F53\u76F4\u63A5\u649E\u788E\u5DE8\u77F3\u3002\u6781\u5176\u5584\u4E8E\u4FDD\u62A4\u5E7C\u5D3D\u3002", evo: [29, 31] },
  32: { name: "\u5C3C\u591A\u6717", nameEn: "Nidoran\u2642", types: ["Poison"], stats: [46, 57, 40, 40, 40, 50], h: 0.5, w: 9, ab: "\u6BD2\u523A", desc: "\u5934\u9876\u5DE8\u5927\u7684\u6BD2\u89D2\u662F\u5176\u663E\u8457\u7684\u7279\u5F81\u3002\u5B83\u7684\u8033\u6735\u53EF\u4EE5\u671D\u4EFB\u610F\u65B9\u5411\u8F6C\u52A8\uFF0C\u65F6\u523B\u503E\u542C\u8FDC\u5904\u7684\u52A8\u5411\u3002", evo: [32, 33, 34] },
  33: { name: "\u5C3C\u591A\u529B\u8BFA", nameEn: "Nidorino", types: ["Poison"], stats: [61, 72, 57, 55, 55, 65], h: 0.9, w: 19.5, ab: "\u6BD2\u523A", desc: "\u6027\u683C\u6781\u5177\u653B\u51FB\u6027\u3002\u4E00\u65E6\u53D1\u73B0\u654C\u4EBA\uFF0C\u5B83\u5C31\u4F1A\u7AD6\u8D77\u989D\u5934\u4E0A\u7684\u89D2\uFF0C\u5E76\u5C06\u5267\u6BD2\u6BD2\u6DB2\u6CE8\u5165\u5BF9\u624B\u4F53\u5185\u3002", evo: [32, 33, 34] },
  34: { name: "\u5C3C\u591A\u738B", nameEn: "Nidoking", types: ["Poison", "Ground"], stats: [81, 102, 77, 85, 75, 85], h: 1.4, w: 62, ab: "\u5F3A\u884C", desc: "\u7C97\u58EE\u7684\u5C3E\u5DF4\u4E00\u626B\u5C31\u80FD\u62BD\u65AD\u7535\u7EBF\u6746\u3002\u5934\u9876\u5DE8\u5927\u7684\u6BD2\u89D2\u80FD\u591F\u8F7B\u6613\u8D2F\u7A7F\u6700\u575A\u56FA\u7684\u94BB\u77F3\uFF0C\u529B\u91CF\u72C2\u66B4\u3002", evo: [32, 34] },
  35: { name: "\u76AE\u76AE", nameEn: "Clefairy", types: ["Fairy"], stats: [70, 45, 48, 60, 65, 35], h: 0.6, w: 7.5, ab: "\u9B54\u6CD5\u9632\u5B88", desc: "\u7531\u4E8E\u5176\u53EF\u7231\u7684\u5916\u89C2\uFF0C\u53D7\u5230\u4E86\u65E0\u6570\u4EBA\u7684\u559C\u7231\u3002\u636E\u8BF4\u5728\u6EE1\u6708\u4E4B\u591C\uFF0C\u76AE\u76AE\u4F1A\u805A\u96C6\u5728\u5C71\u9876\u8DF3\u8D77\u795E\u79D8\u7684\u821E\u8E48\u3002", evo: [35, 36] },
  36: { name: "\u76AE\u53EF\u897F", nameEn: "Clefable", types: ["Fairy"], stats: [95, 70, 73, 95, 90, 60], h: 1.3, w: 40, ab: "\u9B54\u6CD5\u9632\u5B88", desc: "\u542C\u529B\u6781\u5176\u654F\u9510\uFF0C\u751A\u81F3\u80FD\u542C\u5230\u4E00\u516C\u91CC\u5916\u843D\u4E0B\u4E00\u6839\u9488\u7684\u58F0\u97F3\u3002\u901A\u5E38\u8EB2\u85CF\u5728\u4EBA\u8FF9\u7F55\u81F3\u7684\u6DF1\u5C71\u3002", evo: [35, 36] },
  41: { name: "\u8D85\u97F3\u8760", nameEn: "Zubat", types: ["Poison", "Flying"], stats: [40, 45, 35, 30, 40, 55], h: 0.8, w: 7.5, ab: "\u7CBE\u795E\u529B", desc: "\u6CA1\u6709\u773C\u775B\uFF0C\u5728\u6F06\u9ED1\u7684\u6D1E\u7A74\u4E2D\u4F9D\u9760\u5634\u91CC\u53D1\u5C04\u51FA\u7684\u8D85\u58F0\u6CE2\u6765\u63A2\u6D4B\u5468\u56F4\u7684\u969C\u788D\u7269\u5E76\u6355\u6349\u730E\u7269\u3002", evo: [41, 42] },
  42: { name: "\u5927\u5634\u8760", nameEn: "Golbat", types: ["Poison", "Flying"], stats: [75, 80, 70, 65, 75, 90], h: 1.6, w: 55, ab: "\u7CBE\u795E\u529B", desc: "\u5634\u5DF4\u5927\u5F97\u60CA\u4EBA\u3002\u4E00\u65E6\u5B83\u54AC\u4F4F\u730E\u7269\uFF0C\u5C31\u4F1A\u4E0D\u505C\u5730\u5438\u8840\u76F4\u5230\u586B\u6EE1\u809A\u5B50\uFF0C\u662F\u9ED1\u591C\u4E2D\u7684\u6050\u6016\u5438\u8840\u9B3C\u3002", evo: [41, 42] },
  43: { name: "\u8D70\u8DEF\u8349", nameEn: "Oddish", types: ["Grass", "Poison"], stats: [45, 50, 55, 75, 65, 30], h: 0.5, w: 5.4, ab: "\u53F6\u7EFF\u7D20", desc: "\u767D\u5929\u5C06\u8EAB\u4F53\u57CB\u5728\u571F\u58E4\u4E2D\u6C72\u53D6\u517B\u5206\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u5B83\u4F1A\u6C90\u6D74\u5728\u6708\u5149\u4E0B\uFF0C\u7528\u53CC\u811A\u56DB\u5904\u8D70\u52A8\u6563\u64AD\u79CD\u5B50\u3002", evo: [43, 44, 45] },
  44: { name: "\u81ED\u81ED\u82B1", nameEn: "Gloom", types: ["Grass", "Poison"], stats: [60, 65, 70, 85, 75, 40], h: 0.8, w: 8.6, ab: "\u53F6\u7EFF\u7D20", desc: "\u4ECE\u5634\u89D2\u6D41\u51FA\u7684\u53E3\u6C34\u5176\u5B9E\u662F\u751C\u871C\u7684\u82B1\u871C\u3002\u5B83\u5934\u9876\u4E0A\u7684\u82B1\u6735\u4F1A\u6563\u53D1\u51FA\u6781\u5176\u96BE\u95FB\u3001\u80FD\u8BA9\u4EBA\u660F\u8FF7\u7684\u6076\u81ED\u3002", evo: [43, 44, 45] },
  45: { name: "\u9738\u738B\u82B1", nameEn: "Vileplume", types: ["Grass", "Poison"], stats: [75, 80, 85, 110, 90, 50], h: 1.2, w: 18.6, ab: "\u53F6\u7EFF\u7D20", desc: "\u62E5\u6709\u4E16\u754C\u4E0A\u6700\u5927\u7684\u82B1\u74E3\u3002\u82B1\u7C89\u4E2D\u542B\u6709\u6781\u5176\u5F3A\u70C8\u7684\u6BD2\u7D20\uFF0C\u4E00\u65E6\u5438\u5165\u4F1A\u5F15\u8D77\u4E25\u91CD\u7684\u8FC7\u654F\u4E0E\u9EBB\u75F9\u3002", evo: [43, 45] },
  46: { name: "\u6D3E\u62C9\u65AF", nameEn: "Paras", types: ["Bug", "Grass"], stats: [35, 70, 55, 45, 55, 25], h: 0.3, w: 5.4, ab: "\u5E72\u71E5\u76AE\u80A4", desc: "\u80CC\u4E0A\u751F\u957F\u7740\u540D\u4E3A\u51AC\u866B\u590F\u8349\u7684\u795E\u79D8\u8611\u83C7\u3002\u7531\u4E8E\u53D7\u5230\u4E86\u8611\u83C7\u7684\u63A7\u5236\uFF0C\u5B83\u4F1A\u4E0D\u65AD\u5438\u53D6\u6D3E\u62C9\u65AF\u4F53\u5185\u7684\u8425\u517B\u3002", evo: [46, 47] },
  47: { name: "\u6D3E\u62C9\u65AF\u7279", nameEn: "Parasect", types: ["Bug", "Grass"], stats: [60, 95, 80, 60, 80, 30], h: 1, w: 29.5, ab: "\u5E72\u71E5\u76AE\u80A4", desc: "\u80CC\u90E8\u7684\u8611\u83C7\u5DF2\u7ECF\u5B8C\u5168\u5360\u636E\u4E86\u4E3B\u5BFC\u5730\u4F4D\u3002\u5B83\u90A3\u51E0\u4E4E\u6B7B\u6C14\u6C89\u6C89\u7684\u773C\u775B\u8868\u660E\u5176\u672C\u4F53\u601D\u7EF4\u5DF2\u88AB\u5B8C\u5168\u63A7\u5236\u3002", evo: [46, 47] },
  48: { name: "\u6BDB\u7403", nameEn: "Venonat", types: ["Bug", "Poison"], stats: [60, 55, 50, 40, 55, 45], h: 1, w: 30, ab: "\u590D\u773C", desc: "\u5168\u8EAB\u88AB\u6D53\u5BC6\u7684\u7D2B\u8272\u6BDB\u53D1\u8986\u76D6\u3002\u5927\u773C\u775B\u5176\u5B9E\u662F\u7531\u65E0\u6570\u4E2A\u5C0F\u590D\u773C\u7EC4\u6210\u7684\uFF0C\u80FD\u5728\u9ED1\u6697\u4E2D\u770B\u6E05\u6781\u5C0F\u7684\u866B\u5B50\u3002", evo: [48, 49] },
  49: { name: "\u6469\u9C81\u86FE", nameEn: "Venomoth", types: ["Bug", "Poison"], stats: [70, 65, 60, 90, 75, 90], h: 1.5, w: 12.5, ab: "\u9CDE\u7C89", desc: "\u53EA\u5728\u591C\u95F4\u5C55\u5F00\u6D3B\u52A8\u3002\u7FC5\u8180\u4E0A\u6D82\u6EE1\u4E86\u5404\u79CD\u989C\u8272\u7684\u5267\u6BD2\u9CDE\u7C89\uFF0C\u80FD\u6839\u636E\u9CDE\u7C89\u989C\u8272\u9020\u6210\u4E2D\u6BD2\u6216\u9EBB\u75F9\u3002", evo: [48, 49] },
  50: { name: "\u5730\u9F20", nameEn: "Diglett", types: ["Ground"], stats: [10, 55, 25, 35, 45, 95], h: 0.2, w: 0.8, ab: "\u6C99\u7A74", desc: "\u8868\u76AE\u975E\u5E38\u8584\uFF0C\u5982\u679C\u66B4\u9732\u5728\u9633\u5149\u4E0B\uFF0C\u8840\u6DB2\u4F1A\u88AB\u52A0\u70ED\u5BFC\u81F4\u865A\u5F31\u3002\u56E0\u6B64\u5B83\u4E00\u751F\u4E2D\u51E0\u4E4E\u90FD\u5F85\u5728\u5730\u4E0B\u3002", evo: [50, 51] },
  51: { name: "\u4E09\u5730\u9F20", nameEn: "Dugtrio", types: ["Ground"], stats: [35, 100, 50, 50, 70, 120], h: 0.7, w: 33.3, ab: "\u6C99\u7A74", desc: "\u7531\u4E09\u53EA\u5730\u9F20\u534F\u540C\u4F5C\u6218\u3002\u5B83\u4EEC\u80FD\u591F\u901A\u529B\u5408\u4F5C\u6316\u6398\u5230\u5730\u4E0B100\u516C\u91CC\u7684\u6DF1\u5904\uFF0C\u5F15\u53D1\u5C0F\u578B\u7684\u5C40\u90E8\u5730\u9707\u3002", evo: [50, 51] },
  52: { name: "\u55B5\u55B5", nameEn: "Meowth", types: ["Normal"], stats: [40, 45, 35, 40, 40, 90], h: 0.4, w: 4.2, ab: "\u6361\u62FE", desc: "\u975E\u5E38\u559C\u6B22\u5706\u5F62\u3001\u95EA\u95EA\u53D1\u5149\u7684\u91D1\u5C5E\u7269\u4F53\u3002\u5982\u679C\u8D70\u5728\u8857\u4E0A\u53D1\u73B0\u786C\u5E01\uFF0C\u5B83\u4F1A\u975E\u5E38\u5174\u594B\u5730\u5C06\u5176\u6361\u8D77\u3002", evo: [52, 53] },
  53: { name: "\u732B\u8001\u5927", nameEn: "Persian", types: ["Normal"], stats: [65, 70, 60, 65, 65, 115], h: 1, w: 32, ab: "\u67D4\u8F6F", desc: "\u6027\u683C\u50B2\u6162\u4E14\u6781\u96BE\u88AB\u9A6F\u670D\u3002\u989D\u5934\u4E0A\u7684\u7EA2\u8272\u5B9D\u77F3\u80FD\u6563\u53D1\u51FA\u8000\u773C\u7684\u5149\u8292\uFF0C\u662F\u8D22\u5BCC\u4E0E\u4F18\u96C5\u7684\u8C61\u5F81\u3002", evo: [52, 53] },
  56: { name: "\u7334\u602A", nameEn: "Mankey", types: ["Fighting"], stats: [40, 80, 35, 35, 45, 70], h: 0.5, w: 28, ab: "\u5E72\u52B2", desc: "\u6781\u6613\u52A8\u6012\u3002\u5982\u679C\u53D1\u73B0\u6709\u4E00\u53EA\u7334\u602A\u751F\u6C14\uFF0C\u5468\u56F4\u6240\u6709\u7684\u7334\u602A\u90FD\u4F1A\u83AB\u540D\u5176\u5999\u5730\u8DDF\u7740\u4E00\u8D77\u66B4\u6012\u8D77\u6765\u3002", evo: [56, 57] },
  57: { name: "\u706B\u66B4\u7334", nameEn: "Primeape", types: ["Fighting"], stats: [65, 105, 60, 60, 70, 95], h: 1, w: 32, ab: "\u5E72\u52B2", desc: "\u6C38\u8FDC\u5904\u4E8E\u6781\u5EA6\u7684\u66B4\u6012\u72B6\u6001\u4E2D\u3002\u5B83\u7684\u8840\u7BA1\u4F1A\u7531\u4E8E\u66B4\u6012\u800C\u81A8\u80C0\uFF0C\u5982\u679C\u4E00\u76F4\u6012\u4E0D\u53EF\u904F\uFF0C\u751A\u81F3\u4F1A\u5728\u7761\u68A6\u4E2D\u66B4\u6BD9\u3002", evo: [56, 57] },
  60: { name: "\u868A\u9999\u874C\u86AA", nameEn: "Poliwag", types: ["Water"], stats: [40, 50, 40, 40, 40, 90], h: 0.6, w: 12.4, ab: "\u50A8\u6C34", desc: "\u809A\u5B50\u4E0A\u7684\u9ED1\u8272\u6F29\u6DA1\u5176\u5B9E\u662F\u5B83\u900F\u51FA\u6765\u7684\u5185\u810F\u3002\u7531\u4E8E\u6CA1\u6709\u811A\uFF0C\u5B83\u53EA\u80FD\u5728\u6C34\u91CC\u4F18\u96C5\u5730\u6E38\u52A8\u3002", evo: [60, 61, 62] },
  61: { name: "\u868A\u9999\u541B", nameEn: "Poliwhirl", types: ["Water"], stats: [65, 65, 65, 50, 50, 90], h: 1, w: 20, ab: "\u50A8\u6C34", desc: "\u867D\u7136\u80FD\u591F\u5728\u9646\u5730\u4E0A\u76F4\u7ACB\u884C\u8D70\uFF0C\u4F46\u5728\u6C34\u91CC\u6E38\u6CF3\u624D\u662F\u5B83\u6700\u64C5\u957F\u7684\u4E8B\u60C5\u3002\u809A\u5B50\u4E0A\u7684\u6F29\u6DA1\u80FD\u50AC\u7720\u5BF9\u624B\u3002", evo: [60, 61, 62] },
  62: { name: "\u868A\u9999\u6CF3\u58EB", nameEn: "Poliwrath", types: ["Water", "Fighting"], stats: [90, 95, 95, 70, 90, 70], h: 1.3, w: 54, ab: "\u50A8\u6C34", desc: "\u5168\u8EAB\u51E0\u4E4E\u6CA1\u6709\u591A\u4F59\u7684\u8102\u80AA\uFF0C\u5168\u90E8\u90FD\u662F\u5065\u7855\u7684\u808C\u8089\u3002\u80FD\u591F\u4E0D\u505C\u6B47\u5730\u6A2A\u6E21\u592A\u5E73\u6D0B\uFF0C\u6E38\u901F\u6781\u5FEB\u3002", evo: [60, 62] },
  69: { name: "\u5587\u53ED\u82BD", nameEn: "Bellsprout", types: ["Grass", "Poison"], stats: [50, 75, 35, 70, 30, 40], h: 0.7, w: 4, ab: "\u53F6\u7EFF\u7D20", desc: "\u8EAB\u4F53\u6781\u5176\u7EA4\u7EC6\uFF0C\u80FD\u591F\u901A\u8FC7\u626D\u52A8\u8EAB\u4F53\u6765\u907F\u5F00\u4EFB\u4F55\u7269\u7406\u653B\u51FB\u3002\u53E3\u4E2D\u4F1A\u5410\u51FA\u80FD\u7194\u5316\u94C1\u677F\u7684\u6EB6\u89E3\u6DB2\u3002", evo: [69, 70, 71] },
  70: { name: "\u53E3\u5446\u82B1", nameEn: "Weepinbell", types: ["Grass", "Poison"], stats: [65, 90, 50, 85, 45, 55], h: 1, w: 6.4, ab: "\u53F6\u7EFF\u7D20", desc: "\u9965\u997F\u65F6\u4F1A\u7528\u5DE8\u5927\u7684\u888B\u72B6\u5927\u5634\u5C06\u5468\u56F4\u6E38\u52A8\u7684\u6D3B\u4F53\u730E\u7269\u4E00\u53E3\u541E\u4E0B\u3002\u5206\u6CCC\u51FA\u7684\u6D88\u5316\u6DB2\u6709\u6781\u5176\u6D53\u70C8\u7684\u9178\u5473\u3002", evo: [69, 70, 71] },
  71: { name: "\u5927\u98DF\u82B1", nameEn: "Victreebel", types: ["Grass", "Poison"], stats: [80, 105, 65, 100, 70, 70], h: 1.7, w: 15.5, ab: "\u53F6\u7EFF\u7D20", desc: "\u4F1A\u5728\u5934\u4E0A\u6563\u53D1\u51FA\u7C7B\u4F3C\u82B1\u871C\u822C\u7684\u9999\u6C14\uFF0C\u5438\u5F15\u730E\u7269\u9760\u8FD1\uFF0C\u7136\u540E\u7528\u5E03\u6EE1\u7C98\u6DB2\u7684\u5927\u5634\u5C06\u730E\u7269\u76F4\u63A5\u541E\u566C\u3002", evo: [69, 71] },
  72: { name: "\u739B\u7459\u6C34\u6BCD", nameEn: "Tentacool", types: ["Water", "Poison"], stats: [40, 40, 35, 50, 100, 70], h: 0.9, w: 45.5, ab: "\u6052\u51C0\u4E4B\u8EAF", desc: "\u8EAB\u4F53\u670999%\u662F\u7531\u6C34\u7EC4\u6210\u7684\u3002\u5B83\u7684\u5934\u4E0A\u957F\u6709\u7EA2\u8272\u7684\u6C34\u6676\u5706\u73E0\uFF0C\u4F1A\u4ECE\u4E2D\u53D1\u5C04\u51FA\u5F3A\u70C8\u7684\u6BD2\u6027\u7535\u78C1\u6CE2\u3002", evo: [72, 73] },
  73: { name: "\u6BD2\u523A\u6C34\u6BCD", nameEn: "Tentacruel", types: ["Water", "Poison"], stats: [80, 70, 65, 80, 120, 100], h: 1.6, w: 55, ab: "\u6052\u51C0\u4E4B\u8EAF", desc: "\u62E5\u670980\u53EA\u53EF\u4EE5\u81EA\u7531\u4F38\u7F29\u7684\u5267\u6BD2\u89E6\u624B\u3002\u4E00\u65E6\u88AB\u5B83\u7F20\u4F4F\uFF0C\u5F3A\u70C8\u7684\u6BD2\u7D20\u4F1A\u5728\u77AC\u95F4\u8513\u5EF6\u5BF9\u624B\u5168\u8EAB\u3002", evo: [72, 73] },
  74: { name: "\u5C0F\u62F3\u77F3", nameEn: "Geodude", types: ["Rock", "Ground"], stats: [40, 80, 100, 30, 30, 20], h: 0.4, w: 20, ab: "\u7ED3\u5B9E", desc: "\u7531\u4E8E\u957F\u5F97\u975E\u5E38\u50CF\u666E\u901A\u7684\u77F3\u5934\uFF0C\u4EBA\u4EEC\u5728\u5C71\u8DEF\u4E0A\u8D70\u52A8\u65F6\uFF0C\u7ECF\u5E38\u4F1A\u4E0D\u5C0F\u5FC3\u8E29\u5230\u5B83\u800C\u5F15\u53D1\u51B2\u7A81\u3002", evo: [74, 75, 76] },
  75: { name: "\u9686\u9686\u77F3", nameEn: "Graveler", types: ["Rock", "Ground"], stats: [55, 95, 115, 45, 45, 35], h: 1, w: 105, ab: "\u7ED3\u5B9E", desc: "\u5728\u9661\u5CED\u7684\u5C71\u5761\u4E0A\u6A2A\u51B2\u76F4\u649E\u3002\u9047\u5230\u6321\u5728\u9762\u524D\u7684\u4EFB\u4F55\u5CA9\u77F3\uFF0C\u5B83\u90FD\u4F1A\u76F4\u63A5\u7528\u8EAB\u4F53\u5C06\u5176\u78BE\u5F97\u7C89\u788E\u3002", evo: [74, 75, 76] },
  76: { name: "\u9686\u9686\u5CA9", nameEn: "Golem", types: ["Rock", "Ground"], stats: [80, 120, 130, 55, 65, 45], h: 1.4, w: 300, ab: "\u7ED3\u5B9E", desc: "\u8EAB\u4F53\u88AB\u6781\u575A\u786C\u7684\u5CA9\u77F3\u5916\u58F3\u5305\u88F9\u3002\u636E\u8BF4\u5B83\u4F1A\u901A\u8FC7\u8715\u53BB\u8EAB\u4E0A\u7684\u65E7\u77F3\u58F3\u6765\u8BA9\u81EA\u5DF1\u7684\u8EAB\u4F53\u4F53\u578B\u53D8\u5927\u3002", evo: [74, 76] },
  77: { name: "\u5C0F\u706B\u9A6C", nameEn: "Ponyta", types: ["Fire"], stats: [50, 85, 55, 65, 65, 90], h: 1, w: 30, ab: "\u9003\u8DD1", desc: "\u521A\u51FA\u751F\u65F6\u8FDE\u7AD9\u7ACB\u90FD\u5F88\u56F0\u96BE\uFF0C\u4F46\u5B83\u4F1A\u901A\u8FC7\u4E0D\u65AD\u8DF3\u8DC3\u5954\u8DD1\u6765\u953B\u70BC\u81EA\u5DF1\u7684\u56DB\u80A2\uFF0C\u5954\u8DD1\u901F\u5EA6\u6781\u5FEB\u3002", evo: [77, 78] },
  78: { name: "\u70C8\u7130\u9A6C", nameEn: "Rapidash", types: ["Fire"], stats: [65, 100, 70, 80, 80, 105], h: 1.7, w: 95, ab: "\u9003\u8DD1", desc: "\u7EA2\u83B2\u822C\u7684\u70C8\u706B\u4ECE\u5176\u5168\u8EAB\u5404\u5904\u4E0D\u65AD\u55B7\u5410\u51FA\u6765\u3002\u5176\u5954\u8DD1\u65F6\u72B9\u5982\u4E00\u9897\u7EA2\u8272\u7684\u6D41\u661F\u5212\u8FC7\uFF0C\u6781\u4E3A\u7F8E\u4E3D\u3002", evo: [77, 78] },
  79: { name: "\u5446\u5446\u517D", nameEn: "Slowpoke", types: ["Water", "Psychic"], stats: [90, 65, 65, 40, 40, 15], h: 1.2, w: 36, ab: "\u8FDF\u949D", desc: "\u52A8\u4F5C\u548C\u601D\u7EF4\u90FD\u6781\u5176\u8FDF\u949D\u3002\u5373\u4F7F\u5C3E\u5DF4\u88AB\u54AC\u5230\uFF0C\u5B83\u4E5F\u8981\u9694\u4E0A\u597D\u51E0\u5206\u949F\u624D\u80FD\u5BDF\u89C9\u5E76\u53D1\u51FA\u75DB\u547C\u3002", evo: [79, 80] },
  80: { name: "\u5446\u58F3\u517D", nameEn: "Slowbro", types: ["Water", "Psychic"], stats: [95, 75, 110, 100, 80, 30], h: 1.6, w: 78.5, ab: "\u8FDF\u949D", desc: "\u7531\u4E8E\u5C3E\u5DF4\u88AB\u5927\u820C\u8D1D\u7D27\u7D27\u54AC\u4F4F\uFF0C\u5BFC\u81F4\u5B83\u8FDB\u5316\u6210\u4E86\u5446\u58F3\u517D\u3002\u73B0\u5728\u5927\u820C\u8D1D\u5DF2\u7ECF\u548C\u5B83\u878D\u4E3A\u4E86\u4E00\u4F53\u3002", evo: [79, 80] },
  81: { name: "\u5C0F\u78C1\u602A", nameEn: "Magnemite", types: ["Electric", "Steel"], stats: [25, 35, 70, 95, 55, 45], h: 0.3, w: 6, ab: "\u78C1\u529B", desc: "\u80FD\u591F\u901A\u8FC7\u8EAB\u4F53\u4E24\u4FA7\u7684\u7535\u78C1\u94C1\u53D1\u5C04\u51FA\u5F3A\u70C8\u7684\u53CD\u91CD\u529B\u7535\u78C1\u6CE2\uFF0C\u4F7F\u81EA\u5DF1\u9759\u9759\u5730\u60AC\u6D6E\u5728\u534A\u7A7A\u4E2D\u3002", evo: [81, 82] },
  82: { name: "\u4E09\u5408\u4E00\u78C1\u602A", nameEn: "Magneton", types: ["Electric", "Steel"], stats: [50, 60, 95, 120, 70, 70], h: 1, w: 60, ab: "\u78C1\u529B", desc: "\u7531\u4E09\u53EA\u5C0F\u78C1\u602A\u901A\u8FC7\u5F3A\u5927\u7684\u7535\u78C1\u529B\u8FDE\u63A5\u5728\u4E00\u8D77\u3002\u5F53\u5B83\u4EEC\u53D1\u5C04\u9AD8\u9891\u7535\u78C1\u6CE2\u65F6\uFF0C\u5468\u56F4\u7684\u6307\u5357\u9488\u4F1A\u5931\u6548\u3002", evo: [81, 82] },
  83: { name: "\u5927\u8471\u9E2D", nameEn: "Farfetch'd", types: ["Normal", "Flying"], stats: [52, 90, 55, 58, 62, 60], h: 0.8, w: 15, ab: "\u9510\u5229\u76EE\u5149", desc: "\u624B\u91CC\u603B\u662F\u62FF\u7740\u4E00\u6839\u7F8E\u5473\u7684\u5927\u8471\u3002\u5982\u679C\u5B83\u7684\u5927\u8471\u4E22\u5931\u4E86\uFF0C\u5B83\u4F1A\u611F\u5230\u6781\u5EA6\u60B2\u4F24\u5E76\u5F53\u573A\u54ED\u6CE3\u3002", evo: [83] },
  84: { name: "\u561F\u561F", nameEn: "Doduo", types: ["Normal", "Flying"], stats: [35, 85, 45, 35, 35, 75], h: 1.4, w: 39.2, ab: "\u9003\u8DD1", desc: "\u62E5\u6709\u4E24\u4E2A\u72EC\u7ACB\u7684\u8111\u888B\uFF0C\u80FD\u591F\u5728\u5954\u8DD1\u65F6\u4EA4\u66FF\u547C\u5438\uFF0C\u6781\u5176\u64C5\u957F\u5728\u8349\u539F\u4E0A\u9AD8\u901F\u98DE\u5954\u3002", evo: [84, 85] },
  85: { name: "\u561F\u561F\u5229", nameEn: "Dodrio", types: ["Normal", "Flying"], stats: [60, 110, 70, 60, 60, 110], h: 1.8, w: 85.2, ab: "\u9003\u8DD1", desc: "\u62E5\u6709\u4E09\u4E2A\u6781\u5176\u806A\u660E\u7684\u8111\u888B\uFF0C\u5206\u522B\u4EE3\u8868\u7740\u5FEB\u4E50\u3001\u60B2\u4F24\u548C\u6124\u6012\u3002\u5B83\u4EEC\u4F1A\u8F6E\u6D41\u653E\u54E8\u8B66\u60D5\u5371\u9669\u3002", evo: [84, 85] },
  86: { name: "\u5C0F\u6D77\u72EE", nameEn: "Seel", types: ["Water"], stats: [65, 45, 55, 45, 70, 45], h: 1.1, w: 90, ab: "\u539A\u8102\u80AA", desc: "\u88AB\u539A\u539A\u7684\u7EAF\u767D\u6BDB\u76AE\u5305\u88F9\u3002\u975E\u5E38\u559C\u6B22\u5728\u96F6\u4E0B40\u5EA6\u7684\u5BD2\u51B7\u51B0\u6C34\u4E2D\u5B09\u620F\u6E38\u6CF3\uFF0C\u6297\u5BD2\u80FD\u529B\u6781\u5F3A\u3002", evo: [86, 87] },
  87: { name: "\u767D\u6D77\u72EE", nameEn: "Dewgong", types: ["Water", "Ice"], stats: [90, 70, 80, 70, 95, 70], h: 1.8, w: 120, ab: "\u539A\u8102\u80AA", desc: "\u96EA\u767D\u65E0\u7455\u7684\u8EAB\u4F53\u5728\u51B0\u5DDD\u4E0A\u6781\u4E3A\u8000\u773C\u3002\u5B83\u90A3\u4E00\u8EAB\u539A\u8102\u80AA\u80FD\u5F7B\u5E95\u9694\u7EDD\u5BD2\u51B7\uFF0C\u52A8\u4F5C\u6781\u5176\u4F18\u96C5\u3002", evo: [86, 87] },
  88: { name: "\u81ED\u6CE5", nameEn: "Grimer", types: ["Poison"], stats: [80, 80, 50, 40, 50, 25], h: 0.9, w: 30, ab: "\u6076\u81ED", desc: "\u8BDE\u751F\u4E8E\u5DE5\u4E1A\u5E9F\u6C34\u548C\u70C2\u6CE5\u4E2D\u3002\u5168\u8EAB\u4E0A\u4E0B\u5145\u65A5\u7740\u6781\u5176\u523A\u9F3B\u96BE\u95FB\u7684\u6076\u81ED\uFF0C\u6240\u8FC7\u4E4B\u5904\u5BF8\u8349\u4E0D\u751F\u3002", evo: [88, 89] },
  89: { name: "\u81ED\u81ED\u6CE5", nameEn: "Muk", types: ["Poison"], stats: [105, 105, 75, 65, 100, 50], h: 1.2, w: 30, ab: "\u6076\u81ED", desc: "\u6781\u5EA6\u6709\u6BD2\u3002\u54EA\u6015\u53EA\u662F\u4ECE\u5B83\u8EAB\u4E0A\u6389\u843D\u7684\u4E00\u6EF4\u6BD2\u6DB2\uFF0C\u90FD\u80FD\u5728\u77AC\u95F4\u8BA9\u4E00\u6574\u7247\u80A5\u6C83\u7684\u519C\u7530\u5F7B\u5E95\u8352\u829C\u3002", evo: [88, 89] },
  90: { name: "\u5927\u820C\u8D1D", nameEn: "Shellder", types: ["Water"], stats: [30, 65, 100, 45, 25, 40], h: 0.3, w: 4, ab: "\u786C\u58F3\u76D4\u7532", desc: "\u5916\u58F3\u975E\u5E38\u575A\u56FA\uFF0C\u751A\u81F3\u8FDE\u94BB\u77F3\u90FD\u80FD\u62B5\u6321\u3002\u7ECF\u5E38\u5410\u51FA\u7C89\u7EA2\u8272\u7684\u5C0F\u820C\u5934\uFF0C\u5728\u6C34\u91CC\u6E38\u52A8\u65F6\u4F1A\u5408\u62E2\u5916\u58F3\u3002", evo: [90, 91] },
  91: { name: "\u523A\u7532\u8D1D", nameEn: "Cloyster", types: ["Water", "Ice"], stats: [50, 95, 180, 85, 45, 70], h: 1.5, w: 132.5, ab: "\u786C\u58F3\u76D4\u7532", desc: "\u62E5\u6709\u94A2\u94C1\u822C\u575A\u786C\u3001\u957F\u6EE1\u957F\u523A\u7684\u5DE8\u5927\u53CC\u91CD\u7532\u58F3\u3002\u5B83\u80FD\u901A\u8FC7\u5408\u62E2\u7532\u58F3\u55B7\u5C04\u6C34\u6D41\u6765\u53D1\u52A8\u5F3A\u529B\u51B2\u51FB\u3002", evo: [90, 91] },
  96: { name: "\u50AC\u7720\u8C98", nameEn: "Drowzee", types: ["Psychic"], stats: [60, 48, 45, 43, 90, 42], h: 1, w: 32.4, ab: "\u4E0D\u7720", desc: "\u636E\u8BF4\u5B83\u662F\u53E4\u4EE3\u98DF\u68A6\u795E\u517D\u2018\u8C98\u2019\u7684\u540E\u4EE3\u3002\u5B83\u6700\u559C\u6B22\u5403\u4EBA\u7C7B\u5C0F\u5B69\u5B50\u7684\u68A6\u5883\uFF0C\u5BF9\u5669\u68A6\u6781\u5176\u654F\u611F\u3002", evo: [96, 97] },
  97: { name: "\u5F15\u68A6\u8C98\u4EBA", nameEn: "Hypno", types: ["Psychic"], stats: [85, 73, 70, 73, 115, 67], h: 1.6, w: 75.6, ab: "\u4E0D\u7720", desc: "\u624B\u91CC\u62FF\u7740\u4E00\u4E2A\u95EA\u70C1\u5FAE\u5149\u7684\u949F\u6446\u3002\u5982\u679C\u5B83\u5728\u4F60\u9762\u524D\u6709\u8282\u594F\u5730\u6447\u6643\uFF0C\u4EFB\u4F55\u4EBA\u90FD\u9003\u4E0D\u8FC7\u88AB\u5B83\u50AC\u7720\u7684\u547D\u8FD0\u3002", evo: [96, 97] },
  98: { name: "\u5927\u94B3\u87F9", nameEn: "Krabby", types: ["Water"], stats: [30, 105, 90, 25, 25, 50], h: 0.4, w: 6.5, ab: "\u602A\u529B\u94B3", desc: "\u5728\u6C99\u6EE9\u4E0A\u6253\u6D1E\u5C45\u4F4F\u3002\u5982\u679C\u9047\u5230\u5929\u654C\uFF0C\u5B83\u4F1A\u4ECE\u53E3\u4E2D\u5410\u51FA\u5927\u91CF\u7684\u767D\u8272\u6CE1\u6CE1\uFF0C\u5C06\u81EA\u5DF1\u5B8C\u5168\u9690\u85CF\u8D77\u6765\u3002", evo: [98, 99] },
  99: { name: "\u5DE8\u94B3\u87F9", nameEn: "Kingler", types: ["Water"], stats: [55, 130, 115, 50, 50, 75], h: 1.3, w: 60, ab: "\u602A\u529B\u94B3", desc: "\u62E5\u6709\u4E00\u53EA\u91CD\u8FBE10\u516C\u65A4\u7684\u5DE8\u5927\u94B3\u5B50\u3002\u5176\u94B3\u5B50\u5939\u5408\u529B\u5EA6\u6781\u5176\u60CA\u4EBA\uFF0C\u4F46\u4E5F\u7531\u4E8E\u8FC7\u91CD\u800C\u5BB9\u6613\u5728\u6218\u6597\u4E2D\u5931\u53BB\u5E73\u8861\u3002", evo: [98, 99] },
  100: { name: "\u96F7\u7535\u7403", nameEn: "Voltorb", types: ["Electric"], stats: [40, 30, 50, 55, 55, 100], h: 0.5, w: 10.4, ab: "\u9759\u7535", desc: "\u5916\u5F62\u975E\u5E38\u50CF\u7CBE\u7075\u7403\uFF0C\u7ECF\u5E38\u6EDA\u5728\u5730\u4E0A\u3002\u5982\u679C\u6709\u4EBA\u4E0D\u5C0F\u5FC3\u78B0\u5230\u5B83\uFF0C\u5B83\u4F1A\u53D1\u51FA\u5F3A\u70C8\u7684\u7206\u7834\u7535\u51FB\u3002", evo: [100, 101] },
  101: { name: "\u987D\u76AE\u96F7\u5F39", nameEn: "Electrode", types: ["Electric"], stats: [60, 50, 70, 80, 80, 150], h: 1.2, w: 66.6, ab: "\u9759\u7535", desc: "\u4F53\u5185\u50A8\u5B58\u4E86\u6781\u5176\u5E9E\u5927\u7684\u7535\u80FD\u3002\u5B83\u662F\u6240\u6709\u5B9D\u53EF\u68A6\u4E2D\u901F\u5EA6\u6700\u5FEB\u7684\u4E4B\u4E00\uFF0C\u6781\u5176\u5BB9\u6613\u4E00\u8A00\u4E0D\u5408\u5C31\u5927\u81EA\u7206\u3002", evo: [100, 101] },
  102: { name: "\u86CB\u86CB", nameEn: "Exeggcute", types: ["Grass", "Psychic"], stats: [60, 40, 80, 60, 45, 40], h: 0.4, w: 2.5, ab: "\u53F6\u7EFF\u7D20", desc: "\u7531\u516D\u4E2A\u957F\u5F97\u50CF\u86CB\u7684\u79CD\u5B50\u901A\u8FC7\u5FC3\u7075\u611F\u5E94\u805A\u5728\u4E00\u8D77\u7EC4\u6210\u7684\u5B9D\u53EF\u68A6\u3002\u5982\u679C\u5176\u4E2D\u4E00\u4E2A\u635F\u574F\uFF0C\u5B83\u4EEC\u4F1A\u65E0\u6CD5\u751F\u6D3B\u3002", evo: [102, 103] },
  103: { name: "\u6930\u86CB\u6811", nameEn: "Exeggutor", types: ["Grass", "Psychic"], stats: [95, 95, 85, 125, 75, 55], h: 2, w: 120, ab: "\u53F6\u7EFF\u7D20", desc: "\u957F\u7740\u6930\u5B50\u6811\u822C\u7684\u5916\u89C2\u3002\u6BCF\u4E2A\u6930\u5B50\u90FD\u662F\u4E00\u4E2A\u6709\u72EC\u7ACB\u601D\u7EF4\u7684\u8111\u888B\uFF0C\u6389\u843D\u540E\u4F1A\u81EA\u884C\u6F14\u5316\u6210\u86CB\u86CB\u3002", evo: [102, 103] },
  104: { name: "\u5361\u62C9\u5361\u62C9", nameEn: "Cubone", types: ["Ground"], stats: [50, 50, 95, 40, 50, 35], h: 0.4, w: 6.5, ab: "\u907F\u96F7\u9488", desc: "\u5934\u4E0A\u603B\u662F\u6234\u7740\u6B7B\u53BB\u7684\u6BCD\u4EB2\u7684\u5934\u9AA8\u3002\u5982\u679C\u5B83\u611F\u5230\u5B64\u72EC\u548C\u4F24\u5FC3\uFF0C\u5B83\u4F1A\u7528\u624B\u4E2D\u7684\u9AA8\u5934\u68D2\u6572\u51FB\u5E76\u54C0\u9E23\u3002", evo: [104, 105] },
  105: { name: "\u560E\u5566\u560E\u5566", nameEn: "Marowak", types: ["Ground"], stats: [60, 80, 110, 50, 80, 45], h: 1, w: 45, ab: "\u907F\u96F7\u9488", desc: "\u514B\u670D\u4E86\u5931\u53BB\u6BCD\u4EB2\u7684\u60B2\u75DB\uFF0C\u53D8\u5F97\u6781\u5176\u575A\u5F3A\u51F6\u72E0\u3002\u624B\u4E2D\u7684\u9AA8\u5934\u68D2\u80FD\u6254\u51FA\u6781\u5FEB\u7684\u65CB\u8F6C\u9AA8\u5934\u56DE\u529B\u9556\u3002", evo: [104, 105] },
  106: { name: "\u98DE\u817F\u90CE", nameEn: "Hitmonlee", types: ["Fighting"], stats: [50, 120, 53, 35, 110, 87], h: 1.5, w: 49.8, ab: "\u820D\u8EAB", desc: "\u88AB\u79F0\u4E3A\u2018\u8E22\u6280\u4E4B\u9B3C\u2019\u3002\u5B83\u7684\u53CC\u817F\u80FD\u50CF\u5F39\u7C27\u4E00\u6837\u81EA\u7531\u4F38\u957F\uFF0C\u98DE\u8E22\u80FD\u77AC\u95F4\u7C89\u788E\u6700\u575A\u56FA\u7684\u76FE\u724C\u3002", evo: [106] },
  107: { name: "\u5FEB\u62F3\u90CE", nameEn: "Hitmonchan", types: ["Fighting"], stats: [50, 105, 79, 35, 110, 76], h: 1.4, w: 50.2, ab: "\u94C1\u62F3", desc: "\u88AB\u79F0\u4E3A\u2018\u62F3\u51FB\u4E4B\u738B\u2019\u3002\u5B83\u7684\u91CD\u62F3\u6325\u901F\u5FEB\u5230\u8FDE\u8089\u773C\u90FD\u65E0\u6CD5\u6355\u6349\uFF0C\u80FD\u5728\u77AC\u95F4\u6253\u51FA\u8BA9\u4EBA\u76EE\u7729\u7684\u8FDE\u6253\u3002", evo: [107] },
  108: { name: "\u5927\u820C\u5934", nameEn: "Lickitung", types: ["Normal"], stats: [90, 55, 75, 60, 75, 30], h: 1.2, w: 65.5, ab: "\u6211\u884C\u6211\u7D20", desc: "\u957F\u6709\u6BD4\u8EAB\u4F53\u8FD8\u8981\u957F\u7684\u7C89\u7EA2\u8272\u5927\u820C\u5934\u3002\u5B83\u4F1A\u7528\u820C\u5934\u8214\u62ED\u6240\u6709\u5B83\u611F\u5174\u8DA3\u7684\u4E8B\u7269\uFF0C\u7C98\u6DB2\u542B\u6709\u9EBB\u75F9\u6027\u3002", evo: [108] },
  109: { name: "\u74E6\u65AF\u5F39", nameEn: "Koffing", types: ["Poison"], stats: [40, 65, 95, 60, 45, 35], h: 0.6, w: 1, ab: "\u98D8\u6D6E", desc: "\u4F53\u5185\u7684\u6709\u6BD2\u6C14\u4F53\u6BD4\u7A7A\u6C14\u8F7B\uFF0C\u6240\u4EE5\u80FD\u98D8\u6D6E\u3002\u5B83\u4F1A\u4E0D\u65AD\u5411\u56DB\u5468\u55B7\u5410\u51FA\u6781\u5176\u523A\u9F3B\u96BE\u95FB\u7684\u9ED1\u8272\u6BD2\u96FE\u3002", evo: [109, 110] },
  110: { name: "\u53CC\u5F39\u74E6\u65AF", nameEn: "Weezing", types: ["Poison"], stats: [65, 90, 120, 85, 70, 60], h: 1.2, w: 9.5, ab: "\u98D8\u6D6E", desc: "\u7531\u4E24\u4E2A\u74E6\u65AF\u5F39\u878D\u5408\u800C\u6210\u3002\u5B83\u4F1A\u901A\u8FC7\u5438\u5165\u5DE5\u4E1A\u5783\u573E\u4E2D\u7684\u6709\u6BD2\u6C14\u4F53\u6765\u7EF4\u6301\u751F\u547D\uFF0C\u6027\u683C\u975E\u5E38\u5177\u6709\u9ECF\u6027\u3002", evo: [109, 110] },
  111: { name: "\u72EC\u89D2\u7280\u725B", nameEn: "Rhyhorn", types: ["Ground", "Rock"], stats: [80, 85, 95, 30, 30, 25], h: 1, w: 115, ab: "\u575A\u786C\u8111\u888B", desc: "\u5168\u8EAB\u4E0A\u4E0B\u88AB\u575A\u786C\u65E0\u6BD4\u7684\u539A\u94E0\u7532\u8986\u76D6\u3002\u8111\u5B50\u4E0D\u592A\u7075\u5149\uFF0C\u4E00\u65E6\u5F00\u59CB\u5411\u524D\u51B2\u649E\u5C31\u65E0\u6CD5\u505C\u4E0B\u3002", evo: [111, 112] },
  112: { name: "\u94BB\u89D2\u7280\u517D", nameEn: "Rhydon", types: ["Ground", "Rock"], stats: [105, 130, 120, 45, 45, 40], h: 1.9, w: 120, ab: "\u575A\u786C\u8111\u888B", desc: "\u5C3E\u5DF4\u548C\u89D2\u7684\u529B\u91CF\u90FD\u6781\u5176\u5DE8\u5927\u3002\u989D\u5934\u4E0A\u7684\u5C16\u89D2\u80FD\u50CF\u7535\u94BB\u4E00\u6837\u9AD8\u901F\u65CB\u8F6C\uFF0C\u80FD\u94BB\u7A7F\u6700\u786C\u7684\u5408\u91D1\u3002", evo: [111, 112] },
  113: { name: "\u5409\u5229\u86CB", nameEn: "Chansey", types: ["Normal"], stats: [250, 5, 5, 35, 105, 50], h: 1.1, w: 34.6, ab: "\u81EA\u7136\u56DE\u590D", desc: "\u6027\u683C\u6781\u5176\u6E29\u67D4\u548C\u5584\u3002\u809A\u5B50\u53E3\u888B\u91CC\u7684\u86CB\u6781\u5176\u5BCC\u6709\u8425\u517B\uFF0C\u5B83\u4F1A\u6177\u6168\u5730\u628A\u86CB\u5206\u7ED9\u53D7\u4F24\u7684\u5B9D\u53EF\u68A6\u5403\u3002", evo: [113] },
  114: { name: "\u8513\u85E4\u602A", nameEn: "Tangela", types: ["Grass"], stats: [65, 55, 115, 100, 40, 60], h: 1, w: 35, ab: "\u53F6\u7EFF\u7D20", desc: "\u5168\u8EAB\u88AB\u5BC6\u5BC6\u9EBB\u9EBB\u7684\u84DD\u8272\u85E4\u8513\u7F20\u7ED5\uFF0C\u6CA1\u6709\u4EBA\u89C1\u8FC7\u5B83\u85E4\u8513\u4E0B\u9762\u7684\u771F\u5B9E\u6A21\u6837\u3002\u85E4\u8513\u80FD\u591F\u81EA\u7531\u4F38\u957F\u3002", evo: [114] },
  115: { name: "\u888B\u517D", nameEn: "Kangaskhan", types: ["Normal"], stats: [105, 95, 80, 40, 80, 90], h: 2.2, w: 80, ab: "\u80C6\u91CF", desc: "\u96CC\u6027\u888B\u517D\u809A\u5B50\u4E0A\u7684\u53E3\u888B\u91CC\u6000\u62B1\u7740\u5B83\u7684\u5E7C\u5D3D\u3002\u4E3A\u4E86\u4FDD\u62A4\u5B69\u5B50\uFF0C\u5B83\u4F1A\u5C55\u73B0\u51FA\u6781\u5176\u5F3A\u5927\u7684\u6218\u6597\u529B\u3002", evo: [115] },
  116: { name: "\u58A8\u6D77\u9A6C", nameEn: "Horsea", types: ["Water"], stats: [30, 40, 70, 70, 25, 60], h: 0.4, w: 8, ab: "\u60A0\u6E38\u81EA\u5982", desc: "\u9047\u5230\u5F3A\u654C\u65F6\u4F1A\u4ECE\u53E3\u4E2D\u55B7\u51FA\u9ED1\u8272\u7684\u58A8\u6C41\u6765\u63A9\u62A4\u81EA\u5DF1\u3002\u6E38\u6CF3\u6280\u5DE7\u6781\u5176\u719F\u7EC3\uFF0C\u559C\u6B22\u5403\u5C0F\u578B\u6C34\u751F\u866B\u7C7B\u3002", evo: [116, 117] },
  117: { name: "\u6D77\u523A\u9F99", nameEn: "Seadra", types: ["Water"], stats: [55, 65, 95, 95, 45, 85], h: 1.2, w: 25, ab: "\u60A0\u6E38\u81EA\u5982", desc: "\u5168\u8EAB\u4E0A\u4E0B\u957F\u6EE1\u4E86\u6709\u6BD2\u7684\u5C16\u523A\u3002\u5B83\u7684\u5C3E\u5DF4\u53EF\u4EE5\u5377\u5728\u6D77\u8349\u4E0A\u7761\u89C9\uFF0C\u7ECF\u5E38\u5728\u73CA\u745A\u7901\u9644\u8FD1\u51FA\u6CA1\u3002", evo: [116, 117] },
  118: { name: "\u89D2\u91D1\u9C7C", nameEn: "Goldeen", types: ["Water"], stats: [45, 67, 60, 35, 50, 63], h: 0.6, w: 15, ab: "\u6C34\u5E55", desc: "\u88AB\u79F0\u4E3A\u2018\u6C34\u4E2D\u7684\u821E\u59EC\u2019\u3002\u5B83\u90A3\u5BBD\u5927\u5982\u7EB1\u7684\u9C7C\u9CCD\u5728\u6E38\u52A8\u65F6\u6781\u4E3A\u4F18\u96C5\uFF0C\u4F46\u5934\u4E0A\u7684\u5C16\u89D2\u4E0D\u53EF\u5C0F\u89D1\u3002", evo: [118, 119] },
  119: { name: "\u91D1\u9C7C\u738B", nameEn: "Seaking", types: ["Water"], stats: [80, 92, 65, 65, 80, 68], h: 1.3, w: 39, ab: "\u6C34\u5E55", desc: "\u5728\u79CB\u5929\u7684\u4EA7\u5375\u671F\uFF0C\u5B83\u4EEC\u4F1A\u805A\u5728\u6CB3\u4E2D\u3002\u96C4\u6027\u4F1A\u7528\u989D\u5934\u4E0A\u575A\u786C\u7684\u5229\u89D2\u5728\u6CB3\u5E95\u7684\u5CA9\u77F3\u4E0A\u94BB\u51FA\u4EA7\u5375\u7684\u5DE2\u7A74\u3002", evo: [118, 119] },
  120: { name: "\u6D77\u661F\u661F", nameEn: "Staryu", types: ["Water"], stats: [30, 45, 55, 70, 55, 85], h: 0.8, w: 34.5, ab: "\u81EA\u7136\u56DE\u590D", desc: "\u8EAB\u4F53\u5448\u4E94\u89D2\u661F\u5F62\u3002\u53EA\u8981\u6838\u5FC3\u7EA2\u5B9D\u77F3\u6CA1\u6709\u635F\u574F\uFF0C\u5373\u4F7F\u8EAB\u4F53\u88AB\u5207\u788E\uFF0C\u5B83\u4E5F\u80FD\u5728\u77AC\u95F4\u81EA\u6211\u91CD\u7EC4\u518D\u751F\u3002", evo: [120, 121] },
  121: { name: "\u5B9D\u77F3\u6D77\u661F", nameEn: "Starmie", types: ["Water", "Psychic"], stats: [60, 75, 85, 100, 85, 115], h: 1.1, w: 80, ab: "\u81EA\u7136\u56DE\u590D", desc: "\u8EAB\u4F53\u4E2D\u5FC3\u7684\u7EA2\u5B9D\u77F3\u80FD\u6298\u5C04\u51FA\u4E03\u5F69\u7684\u5149\u8292\u3002\u636E\u8BF4\u5B83\u90A3\u5B8C\u7F8E\u7684\u51E0\u4F55\u5BF9\u79F0\u8EAB\u59FF\u4EE3\u8868\u7740\u5916\u661F\u7684\u9AD8\u8D85\u79D1\u6280\u3002", evo: [120, 121] },
  122: { name: "\u9B54\u5899\u4EBA\u5076", nameEn: "Mr. Mime", types: ["Psychic", "Fairy"], stats: [40, 45, 65, 100, 120, 90], h: 1.3, w: 54.5, ab: "\u9694\u97F3", desc: "\u6781\u5176\u64C5\u957F\u9ED8\u5267\u8868\u6F14\u3002\u5B83\u53EF\u4EE5\u901A\u8FC7\u6446\u52A8\u624B\u81C2\u6765\u751F\u6210\u4E00\u9762\u770B\u4E0D\u89C1\u7684\u3001\u80FD\u591F\u53CD\u5F39\u4EFB\u4F55\u653B\u51FB\u7684\u795E\u79D8\u5899\u58C1\u3002", evo: [122] },
  123: { name: "\u98DE\u5929\u87B3\u8782", nameEn: "Scyther", types: ["Bug", "Flying"], stats: [70, 110, 80, 55, 80, 105], h: 1.5, w: 56, ab: "\u6280\u672F\u9AD8\u624B", desc: "\u53CC\u81C2\u957F\u7740\u50CF\u9570\u5200\u822C\u950B\u5229\u7684\u94A2\u5203\u3002\u5B83\u7684\u79FB\u901F\u5FEB\u5230\u4F1A\u5728\u7A7A\u4E2D\u7559\u4E0B\u6B8B\u5F71\uFF0C\u4E00\u77AC\u95F4\u5C31\u80FD\u5C06\u5DE8\u6811\u780D\u65AD\u3002", evo: [123] },
  124: { name: "\u8FF7\u5507\u59D0", nameEn: "Jynx", types: ["Ice", "Psychic"], stats: [65, 50, 35, 115, 95, 95], h: 1.4, w: 40.6, ab: "\u8FDF\u949D", desc: "\u4F1A\u901A\u8FC7\u626D\u52A8\u8EAB\u4F53\u8DF3\u821E\u6765\u8868\u8FBE\u81EA\u5DF1\u7684\u60C5\u611F\u3002\u542C\u8FC7\u5B83\u6B4C\u58F0\u7684\u4EBA\u90FD\u4F1A\u5FCD\u4E0D\u4F4F\u8DDF\u7740\u5B83\u7684\u8282\u594F\u4E00\u8D77\u6446\u52A8\u3002", evo: [124] },
  125: { name: "\u7535\u51FB\u517D", nameEn: "Electabuzz", types: ["Electric"], stats: [65, 83, 57, 95, 85, 105], h: 1.1, w: 30, ab: "\u9759\u7535", desc: "\u5927\u66B4\u96E8\u65F6\uFF0C\u5B83\u4EEC\u4F1A\u4E89\u5148\u6050\u540E\u5730\u722C\u4E0A\u6811\u9876\u7B49\u5F85\u96F7\u51FB\u3002\u5168\u8EAB\u4E0A\u4E0B\u5145\u65A5\u7740\u5F3A\u70C8\u7684\u7535\u529B\uFF0C\u6781\u6613\u53D1\u6012\u3002", evo: [125] },
  126: { name: "\u9E2D\u5634\u706B\u517D", nameEn: "Magmar", types: ["Fire"], stats: [65, 95, 57, 100, 85, 93], h: 1.3, w: 44.5, ab: "\u706B\u7130\u4E4B\u8EAF", desc: "\u8BDE\u751F\u4E8E\u6D3B\u706B\u5C71\u53E3\u4E2D\u3002\u5B83\u7684\u4F53\u6E29\u9AD8\u8FBE1200\u5EA6\uFF0C\u547C\u51FA\u7684\u7A7A\u6C14\u4E2D\u5E26\u7740\u6EDA\u70EB\u7684\u706B\u661F\u3002\u559C\u6B22\u751F\u6D3B\u5728\u5CA9\u6D46\u4E2D\u3002", evo: [126] },
  127: { name: "\u51EF\u7F57\u65AF", nameEn: "Pinsir", types: ["Bug"], stats: [65, 125, 100, 55, 70, 85], h: 1.5, w: 55, ab: "\u602A\u529B\u94B3", desc: "\u5934\u9876\u5DE8\u5927\u7684\u89D2\u5939\u5408\u529B\u5EA6\u6781\u5176\u60CA\u4EBA\u3002\u4E00\u65E6\u88AB\u5B83\u5939\u4F4F\uFF0C\u54EA\u6015\u662F\u518D\u7C97\u58EE\u7684\u6728\u5934\u4E5F\u4F1A\u88AB\u5F53\u573A\u5939\u6210\u4E24\u622A\u3002", evo: [127] },
  128: { name: "\u80AF\u6CF0\u7F57", nameEn: "Tauros", types: ["Normal"], stats: [75, 100, 95, 40, 70, 110], h: 1.4, w: 88.4, ab: "\u5A01\u5413", desc: "\u7CBE\u529B\u6781\u5176\u65FA\u76DB\u3002\u5B83\u4F1A\u7528\u4E09\u6761\u5C3E\u5DF4\u75AF\u72C2\u62BD\u6253\u81EA\u5DF1\u7684\u8EAB\u4F53\u6765\u8FDB\u884C\u81EA\u6211\u97AD\u7B56\uFF0C\u7136\u540E\u9AD8\u901F\u5411\u524D\u51B2\u649E\u3002", evo: [128] },
  137: { name: "\u591A\u8FB9\u517D", nameEn: "Porygon", types: ["Normal"], stats: [65, 60, 70, 85, 75, 40], h: 0.8, w: 36.5, ab: "\u4E0B\u8F7D", desc: "\u4E16\u754C\u4E0A\u7B2C\u4E00\u53EA\u5B8C\u5168\u7531\u7535\u8111\u6570\u636E\u7F16\u7A0B\u521B\u9020\u51FA\u6765\u7684\u5B9D\u53EF\u68A6\u3002\u80FD\u591F\u81EA\u7531\u8FDB\u51FA\u7535\u5B50\u7F51\u7EDC\u7A7A\u95F4\u3002", evo: [137] },
  138: { name: "\u83CA\u77F3\u517D", nameEn: "Omanyte", types: ["Rock", "Water"], stats: [35, 40, 100, 90, 55, 35], h: 0.4, w: 7.5, ab: "\u786C\u58F3\u76D4\u7532", desc: "\u901A\u8FC7\u53E4\u4EE3\u5316\u77F3\u590D\u6D3B\u6280\u672F\u91CD\u65B0\u91CD\u5851\u51FA\u6765\u7684\u8FDC\u53E4\u5B9D\u53EF\u68A6\u3002\u4F9D\u9760\u4F53\u5185\u7684\u7A7A\u6C14\u6765\u8C03\u8282\u6D6E\u529B\u5E76\u5212\u6C34\u3002", evo: [138, 139] },
  139: { name: "\u591A\u523A\u83CA\u77F3\u517D", nameEn: "Omastar", types: ["Rock", "Water"], stats: [70, 60, 125, 115, 70, 55], h: 1, w: 35, ab: "\u786C\u58F3\u76D4\u7532", desc: "\u5C16\u9510\u7684\u89E6\u624B\u548C\u950B\u5229\u7684\u7259\u9F7F\u80FD\u591F\u8F7B\u6613\u54AC\u788E\u5927\u820C\u8D1D\u7684\u5916\u58F3\u3002\u56E0\u4E3A\u5B83\u7684\u58F3\u592A\u91CD\u5BFC\u81F4\u884C\u52A8\u8FDF\u7F13\u800C\u706D\u7EDD\u3002", evo: [138, 139] },
  140: { name: "\u5316\u77F3\u76D4", nameEn: "Kabuto", types: ["Rock", "Water"], stats: [30, 80, 90, 55, 45, 55], h: 0.5, w: 11.5, ab: "\u6218\u6597\u76D4\u7532", desc: "\u751F\u6D3B\u57283\u4EBF\u5E74\u524D\u7684\u6C99\u6EE9\u4E0A\u3002\u80CC\u90E8\u88AB\u6781\u4E3A\u575A\u786C\u7684\u76FE\u724C\u5916\u58F3\u8986\u76D6\uFF0C\u8179\u90E8\u957F\u6709\u8BB8\u591A\u654F\u9510\u7684\u7EA2\u8272\u53D1\u5149\u773C\u775B\u3002", evo: [140, 141] },
  141: { name: "\u9570\u5200\u76D4", nameEn: "Kabutops", types: ["Rock", "Water"], stats: [60, 115, 105, 65, 70, 80], h: 1.3, w: 40.5, ab: "\u6218\u6597\u76D4\u7532", desc: "\u5728\u6C34\u91CC\u6E38\u6CF3\u7684\u901F\u5EA6\u6781\u5FEB\u3002\u5B83\u90A3\u53CC\u5DE8\u5927\u7684\u9570\u5200\u80FD\u8F7B\u677E\u5C06\u6C34\u4E2D\u7684\u9C7C\u7C7B\u5207\u6210\u4E24\u534A\uFF0C\u5E76\u5438\u98DF\u5176\u4F53\u6DB2\u3002", evo: [140, 141] },
  142: { name: "\u5316\u77F3\u7FFC\u9F99", nameEn: "Aerodactyl", types: ["Rock", "Flying"], stats: [80, 105, 65, 60, 75, 130], h: 1.8, w: 59, ab: "\u538B\u8FEB\u611F", desc: "\u8FDC\u53E4\u65F6\u4EE3\u7684\u7A7A\u4E2D\u9738\u4E3B\u3002\u5B83\u90A3\u4E00\u5634\u952F\u9F7F\u822C\u7684\u7259\u9F7F\u80FD\u8F7B\u6613\u6495\u788E\u4EFB\u4F55\u730E\u7269\u7684\u76AE\u8089\uFF0C\u6781\u4E3A\u72C2\u66B4\u3002", evo: [142] }
};
var OTHER_GENS_POKEMON_MAP = {
  // --- Gen 2 ---
  152: { name: "\u83CA\u8349\u53F6", nameEn: "Chikorita", types: ["Grass"], stats: [45, 49, 65, 49, 65, 45], h: 0.9, w: 6.4, ab: "\u8302\u76DB", desc: "\u6563\u53D1\u7740\u5FAE\u751C\u9999\u6C14\u7684\u53F6\u5B50\u4E0D\u4EC5\u80FD\u8BA9\u5468\u56F4\u53D8\u5F97\u6E29\u548C\uFF0C\u8FD8\u80FD\u63A2\u6D4B\u6E29\u5EA6\u548C\u6E7F\u5EA6\u3002", evo: [152, 153, 154] },
  153: { name: "\u6708\u6842\u53F6", nameEn: "Bayleef", types: ["Grass"], stats: [60, 62, 80, 63, 80, 60], h: 1.2, w: 15.8, ab: "\u8302\u76DB", desc: "\u4ECE\u8116\u5B50\u5468\u56F4\u7684\u53F6\u5B50\u5904\u6563\u53D1\u51FA\u7684\u9999\u6C14\u4E2D\u542B\u6709\u8F9B\u8FA3\u7684\u6210\u5206\uFF0C\u80FD\u8BA9\u95FB\u5230\u7684\u4EBA\u7CBE\u795E\u5927\u632F\u3002", evo: [152, 153, 154] },
  154: { name: "\u5927\u7AFA\u8475", nameEn: "Meganium", types: ["Grass"], stats: [80, 82, 100, 83, 100, 80], h: 1.8, w: 100.5, ab: "\u8302\u76DB", desc: "\u5927\u7AFA\u8475\u5410\u51FA\u7684\u6C14\u606F\u4E2D\u6709\u7740\u8BA9\u67AF\u840E\u7684\u8349\u6728\u590D\u82CF\u7684\u795E\u5947\u529B\u91CF\u3002\u82B1\u74E3\u6563\u53D1\u7684\u9999\u6C14\u5177\u6709\u5E73\u590D\u60C5\u7EEA\u7684\u6548\u679C\u3002", evo: [152, 153, 154] },
  155: { name: "\u706B\u7403\u9F20", nameEn: "Cyndaquil", types: ["Fire"], stats: [39, 52, 43, 60, 50, 65], h: 0.5, w: 7.9, ab: "\u731B\u706B", desc: "\u751F\u6027\u80C6\u5C0F\uFF0C\u53D7\u60CA\u65F6\u80CC\u4E0A\u4F1A\u55B7\u51FA\u718A\u718A\u71C3\u70E7\u7684\u706B\u7130\u3002\u751F\u8D77\u6C14\u6765\u80CC\u4E0A\u7684\u706B\u7130\u4F1A\u683C\u5916\u70BD\u70ED\u3002", evo: [155, 156, 157] },
  156: { name: "\u706B\u5CA9\u9F20", nameEn: "Quilava", types: ["Fire"], stats: [58, 64, 58, 80, 65, 80], h: 0.9, w: 19, ab: "\u731B\u706B", desc: "\u80FD\u7528\u80CC\u4E0A\u7684\u70ED\u6C14\u548C\u55B7\u51FA\u7684\u706B\u7130\u6765\u5A01\u6151\u5BF9\u624B\u3002\u5728\u6218\u6597\u4E2D\uFF0C\u5B83\u7684\u52A8\u4F5C\u654F\u6377\u800C\u5145\u6EE1\u7206\u53D1\u529B\u3002", evo: [155, 156, 157] },
  157: { name: "\u706B\u66B4\u517D", nameEn: "Typhlosion", types: ["Fire"], stats: [78, 84, 78, 109, 85, 100], h: 1.7, w: 79.5, ab: "\u731B\u706B", desc: "\u4F1A\u7528\u6469\u64E6\u51FA\u7684\u707C\u70ED\u6C14\u6D41\u906E\u853D\u56DB\u5468\u3002\u5F53\u5B83\u7684\u6012\u6C14\u8FBE\u5230\u9876\u70B9\u65F6\uFF0C\u4F53\u6E29\u4F1A\u6025\u5267\u4E0A\u5347\uFF0C\u8FDE\u5468\u56F4\u7684\u7A7A\u6C14\u90FD\u4F1A\u98A4\u52A8\u3002", evo: [155, 156, 157] },
  158: { name: "\u5C0F\u952F\u9CC4", nameEn: "Totodile", types: ["Water"], stats: [50, 65, 64, 44, 48, 43], h: 0.6, w: 9.5, ab: "\u6FC0\u6D41", desc: "\u8EAB\u4F53\u867D\u5C0F\u4F46\u6D3B\u6CFC\u597D\u52A8\uFF0C\u4E00\u770B\u5230\u52A8\u7684\u4E1C\u897F\u5C31\u4F1A\u5FCD\u4E0D\u4F4F\u8DD1\u8FC7\u53BB\u4E00\u53E3\u54AC\u4F4F\u3002", evo: [158, 159, 160] },
  159: { name: "\u84DD\u9CC4", nameEn: "Croconaw", types: ["Water"], stats: [65, 80, 80, 59, 63, 58], h: 1.1, w: 25, ab: "\u6FC0\u6D41", desc: "\u5634\u91CC\u957F\u7740\u591A\u8FBE48\u9897\u950B\u5229\u7684\u5C16\u7259\uFF0C\u4E00\u65E6\u54AC\u4F4F\u730E\u7269\u5C31\u7EDD\u4E0D\u677E\u53E3\uFF0C\u76F4\u5230\u5C06\u5176\u6495\u788E\u3002", evo: [158, 159, 160] },
  160: { name: "\u5927\u529B\u9CC4", nameEn: "Feraligatr", types: ["Water"], stats: [85, 105, 100, 79, 83, 78], h: 2.3, w: 88.8, ab: "\u6FC0\u6D41", desc: "\u5DE8\u5927\u7684\u4E0B\u989A\u5177\u6709\u6050\u6016\u7684\u54AC\u5408\u529B\u3002\u5728\u9646\u5730\u4E0A\u867D\u7136\u52A8\u4F5C\u6709\u4E9B\u8FDF\u7F13\uFF0C\u4F46\u6251\u5411\u730E\u7269\u7684\u4E00\u77AC\u95F4\u901F\u5EA6\u6781\u5FEB\u3002", evo: [158, 159, 160] },
  175: { name: "\u6CE2\u514B\u6BD4", nameEn: "Togepi", types: ["Fairy"], stats: [35, 20, 65, 40, 65, 20], h: 0.3, w: 1.5, ab: "\u6D3B\u529B", desc: "\u636E\u8BF4\u86CB\u58F3\u91CC\u88C5\u6EE1\u4E86\u5E78\u798F\uFF0C\u5982\u679C\u6E29\u67D4\u5730\u5BF9\u5F85\u5B83\uFF0C\u5B83\u5C31\u4F1A\u628A\u597D\u8FD0\u548C\u5FEB\u4E50\u5206\u7ED9\u522B\u4EBA\u3002", evo: [175] },
  196: { name: "\u592A\u9633\u4F0A\u5E03", nameEn: "Espeon", types: ["Psychic"], stats: [65, 65, 60, 130, 95, 110], h: 0.9, w: 26.5, ab: "\u540C\u6B65", desc: "\u5BF9\u4E3B\u4EBA\u6781\u5176\u5FE0\u8BDA\u3002\u636E\u8BF4\u5B83\u662F\u4E3A\u4E86\u4FDD\u62A4\u4E3B\u4EBA\u514D\u53D7\u5371\u9669\u800C\u89C9\u9192\u4E86\u8D85\u80FD\u529B\uFF0C\u80FD\u9884\u6D4B\u5929\u6C14\u4E0E\u5BF9\u624B\u7684\u884C\u52A8\u3002", evo: [133, 196] },
  197: { name: "\u6708\u4EAE\u4F0A\u5E03", nameEn: "Umbreon", types: ["Dark"], stats: [95, 65, 110, 60, 130, 65], h: 1, w: 27, ab: "\u540C\u6B65", desc: "\u5728\u6EE1\u6708\u4E4B\u591C\u6216\u5174\u594B\u65F6\uFF0C\u5168\u8EAB\u7684\u5708\u6837\u82B1\u7EB9\u4F1A\u53D1\u51FA\u91D1\u9EC4\u8272\u7684\u795E\u5723\u5149\u8292\uFF0C\u9ED1\u6697\u4E2D\u6781\u5177\u5A01\u80C1\u6027\u3002", evo: [133, 197] },
  212: { name: "\u5DE8\u94B3\u87B3\u8782", nameEn: "Scizor", types: ["Bug", "Steel"], stats: [70, 130, 100, 55, 80, 65], h: 1.8, w: 118, ab: "\u6280\u672F\u9AD8\u624B", desc: "\u62E5\u6709\u50CF\u94A2\u94C1\u822C\u575A\u786C\u7684\u8EAB\u4F53\uFF0C\u666E\u901A\u653B\u51FB\u6839\u672C\u65E0\u6CD5\u4F24\u5176\u5206\u6BEB\u3002\u90A3\u53CC\u5DE8\u5927\u7684\u94B3\u5B50\u80FD\u7838\u788E\u6700\u786C\u7684\u5CA9\u77F3\u3002", evo: [123, 212] },
  243: { name: "\u96F7\u516C", nameEn: "Raikou", types: ["Electric"], stats: [90, 85, 75, 115, 100, 115], h: 1.9, w: 178, ab: "\u538B\u8FEB\u611F", desc: "\u4F53\u5185\u8574\u542B\u7740\u96F7\u7535\u822C\u7684\u72C2\u66B4\u529B\u91CF\u3002\u5B83\u5728\u5927\u5730\u4E0A\u5954\u9A70\u65F6\uFF0C\u4F1A\u53D1\u51FA\u96F7\u9E23\u822C\u7684\u5DE8\u54CD\u3002", evo: [243] },
  244: { name: "\u708E\u5E1D", nameEn: "Entei", types: ["Fire"], stats: [115, 115, 85, 90, 75, 100], h: 2.1, w: 198, ab: "\u538B\u8FEB\u611F", desc: "\u4F34\u968F\u7740\u706B\u5C71\u7206\u53D1\u800C\u8BDE\u751F\u7684\u4F20\u8BF4\u795E\u5947\u5B9D\u8D1D\u3002\u6BCF\u5F53\u5B83\u53D1\u51FA\u5486\u54EE\uFF0C\u4E16\u754C\u4E0A\u7684\u67D0\u4E2A\u89D2\u843D\u706B\u5C71\u5C31\u4F1A\u55B7\u53D1\u3002", evo: [244] },
  245: { name: "\u6C34\u541B", nameEn: "Suicune", types: ["Water"], stats: [100, 75, 115, 90, 115, 85], h: 2, w: 187, ab: "\u538B\u8FEB\u611F", desc: "\u4F20\u8BF4\u662F\u5317\u98CE\u7684\u5316\u8EAB\u3002\u62E5\u6709\u51C0\u5316\u6D51\u6D4A\u6C34\u6E90\u7684\u5723\u6D01\u8D85\u80FD\u529B\uFF0C\u5728\u4E16\u754C\u5404\u5730\u8F7B\u76C8\u5730\u5954\u8DD1\u3002", evo: [245] },
  248: { name: "\u73ED\u57FA\u62C9\u65AF", nameEn: "Tyranitar", types: ["Rock", "Dark"], stats: [100, 134, 110, 95, 100, 61], h: 2, w: 202, ab: "\u626C\u6C99", desc: "\u62E5\u6709\u54EA\u6015\u9AD8\u5C71\u5D29\u6E83\u4E5F\u6BEB\u4E0D\u5728\u4E4E\u7684\u8D85\u5F3A\u8089\u4F53\u3002\u6027\u683C\u72C2\u66B4\u81EA\u50B2\uFF0C\u4E00\u53D1\u6012\u5C31\u4F1A\u5F15\u53D1\u731B\u70C8\u7684\u6C99\u5C18\u66B4\u3002", evo: [248] },
  249: { name: "\u6D1B\u5947\u4E9A", nameEn: "Lugia", types: ["Psychic", "Flying"], stats: [106, 90, 130, 90, 154, 110], h: 5.2, w: 216, ab: "\u538B\u8FEB\u611F", desc: "\u88AB\u4F20\u4E3A\u6D77\u795E\u7684\u795E\u5947\u5B9D\u8D1D\u3002\u636E\u8BF4\u5B83\u53EA\u8981\u8F7B\u8F7B\u6325\u52A8\u7FC5\u8180\uFF0C\u5C31\u80FD\u5F15\u53D1\u957F\u8FBE40\u5929\u7684\u66B4\u98CE\u96E8\u3002", evo: [249] },
  250: { name: "\u51E4\u738B", nameEn: "Ho-Oh", types: ["Fire", "Flying"], stats: [106, 130, 90, 110, 154, 90], h: 3.8, w: 199, ab: "\u538B\u8FEB\u611F", desc: "\u8BB0\u8F7D\u4E8E\u795E\u8BDD\u4E2D\u7684\u4E03\u5F69\u795E\u9E1F\u3002\u636E\u8BF4\u53EA\u8981\u770B\u5230\u5B83\u62CD\u6253\u4E03\u5F69\u7FC5\u8180\uFF0C\u5C31\u80FD\u83B7\u5F97\u6C38\u6052\u7684\u5E78\u798F\u4E0E\u597D\u8FD0\u3002", evo: [250] },
  251: { name: "\u65F6\u62C9\u6BD4", nameEn: "Celebi", types: ["Psychic", "Grass"], stats: [100, 100, 100, 100, 100, 100], h: 0.6, w: 5, ab: "\u81EA\u7136\u56DE\u590D", desc: "\u88AB\u79F0\u4E3A\u68EE\u6797\u5B88\u62A4\u795E\u3002\u62E5\u6709\u7A7F\u8D8A\u65F6\u7A7A\u7684\u795E\u5947\u529B\u91CF\uFF0C\u53EA\u6709\u5728\u548C\u5E73\u7684\u65F6\u4EE3\u5B83\u624D\u4F1A\u73B0\u8EAB\u3002", evo: [251] },
  // --- Gen 3 ---
  252: { name: "\u6728\u5B88\u5BAB", nameEn: "Treecko", types: ["Grass"], stats: [40, 45, 35, 65, 55, 70], h: 0.5, w: 5, ab: "\u8302\u76DB", desc: "\u5728\u68EE\u6797\u91CC\u7684\u5927\u6811\u4E0A\u7B51\u5DE2\u751F\u6D3B\u3002\u5B83\u7684\u811A\u5E95\u957F\u6709\u8BB8\u591A\u5C0F\u523A\uFF0C\u5373\u4F7F\u5728\u5782\u76F4\u7684\u73BB\u7483\u4E0A\u4E5F\u80FD\u5982\u5C65\u5E73\u5730\u3002", evo: [252, 253, 254] },
  253: { name: "\u68EE\u6797\u8725\u8734", nameEn: "Grovyle", types: ["Grass"], stats: [50, 65, 45, 85, 65, 95], h: 0.9, w: 21.6, ab: "\u8302\u76DB", desc: "\u8EAB\u4F53\u4E0A\u957F\u7740\u50CF\u53F6\u7247\u4E00\u6837\u7684\u7FC5\u8180\uFF0C\u80FD\u5728\u6811\u679D\u95F4\u50CF\u98DE\u4E00\u6837\u654F\u6377\u8DF3\u8DC3\uFF0C\u662F\u68EE\u6797\u4E2D\u7684\u65E0\u58F0\u730E\u624B\u3002", evo: [252, 253, 254] },
  254: { name: "\u8725\u8734\u738B", nameEn: "Sceptile", types: ["Grass"], stats: [70, 85, 65, 105, 85, 120], h: 1.7, w: 52.2, ab: "\u8302\u76DB", desc: "\u624B\u8155\u4E0A\u957F\u7740\u6781\u5176\u950B\u5229\u7684\u53F6\u5203\u3002\u5728\u4E1B\u6797\u4E2D\u6D3B\u52A8\u65F6\uFF0C\u5176\u901F\u5EA6\u5FEB\u5230\u8FDE\u8089\u773C\u90FD\u96BE\u4EE5\u8FFD\u4E0A\u3002", evo: [252, 253, 254] },
  255: { name: "\u706B\u7A1A\u9E21", nameEn: "Torchic", types: ["Fire"], stats: [45, 60, 40, 70, 50, 45], h: 0.4, w: 2.5, ab: "\u731B\u706B", desc: "\u4F53\u5185\u6709\u4EA7\u751F\u706B\u7130\u7684\u5668\u5B98\uFF0C\u62B1\u8D77\u6765\u6696\u6D0B\u6D0B\u7684\u3002\u53E3\u4E2D\u80FD\u55B7\u51FA1000\u5EA6\u7684\u718A\u718A\u706B\u7403\u3002", evo: [255, 256, 257] },
  256: { name: "\u529B\u58EE\u9E21", nameEn: "Combusken", types: ["Fire", "Fighting"], stats: [60, 85, 60, 85, 60, 55], h: 0.9, w: 19.5, ab: "\u731B\u706B", desc: "\u901A\u8FC7\u5728\u540E\u5C71\u5954\u8DD1\u6765\u953B\u70BC\u81EA\u5DF1\u7684\u8170\u817F\u3002\u5B83\u90A3\u4E00\u79D2\u949F\u8FDE\u8E2210\u6B21\u7684\u53CC\u817F\u5177\u6709\u6781\u5F3A\u7684\u7834\u574F\u529B\u3002", evo: [255, 256, 257] },
  257: { name: "\u706B\u7130\u9E21", nameEn: "Blaziken", types: ["Fire", "Fighting"], stats: [80, 120, 70, 110, 70, 80], h: 1.9, w: 52, ab: "\u731B\u706B", desc: "\u80FD\u4ECE\u624B\u8155\u548C\u53CC\u811A\u55B7\u5C04\u51FA\u718A\u718A\u70C8\u7130\u3002\u5B83\u7684\u8DF3\u8DC3\u529B\u6781\u5176\u60CA\u4EBA\uFF0C\u4E00\u811A\u80FD\u8E22\u98DE\u4E00\u680B\u9AD8\u8038\u7684\u5927\u697C\u3002", evo: [255, 256, 257] },
  258: { name: "\u6C34\u8DC3\u9C7C", nameEn: "Mudkip", types: ["Water"], stats: [50, 70, 50, 50, 50, 40], h: 0.4, w: 7.6, ab: "\u6FC0\u6D41", desc: "\u5934\u4E0A\u7684\u9CCD\u662F\u6781\u5176\u654F\u611F\u7684\u96F7\u8FBE\uFF0C\u65E0\u9700\u7528\u773C\u775B\uFF0C\u5C31\u80FD\u654F\u9510\u5BDF\u89C9\u5230\u6C34\u4E2D\u548C\u7A7A\u6C14\u4E2D\u5FAE\u5F31\u7684\u98A4\u52A8\u3002", evo: [258, 259, 260] },
  259: { name: "\u6CBC\u8DC3\u9C7C", nameEn: "Marshtomp", types: ["Water", "Ground"], stats: [70, 85, 70, 60, 70, 50], h: 0.7, w: 28, ab: "\u6FC0\u6D41", desc: "\u5728\u6CE5\u5730\u91CC\u751F\u6D3B\u66F4\u4E3A\u81EA\u5982\u3002\u5B83\u7684\u76AE\u80A4\u975E\u5E38\u6ED1\u6E9C\uFF0C\u80FD\u5F7B\u5E95\u9694\u7EDD\u5E72\u71E5\uFF0C\u53CC\u817F\u5F3A\u5065\u3002", evo: [258, 259, 260] },
  260: { name: "\u5DE8\u6CBC\u602A", nameEn: "Swampert", types: ["Water", "Ground"], stats: [100, 110, 90, 85, 90, 60], h: 1.5, w: 81.9, ab: "\u6FC0\u6D41", desc: "\u529B\u91CF\u5DE8\u5927\uFF0C\u80FD\u8F7B\u677E\u62D6\u7740\u4E00\u8258\u4E07\u5428\u5DE8\u8F6E\u6E38\u52A8\u3002\u5B83\u7684\u624B\u81C2\u575A\u786C\u5982\u94C1\uFF0C\u4E00\u62F3\u80FD\u51FB\u788E\u5DE8\u5927\u7684\u6697\u7901\u3002", evo: [258, 259, 260] },
  282: { name: "\u6C99\u5948\u6735", nameEn: "Gardevoir", types: ["Psychic", "Fairy"], stats: [68, 65, 65, 125, 115, 80], h: 1.6, w: 48.4, ab: "\u540C\u6B65", desc: "\u80FD\u901A\u8FC7\u9884\u77E5\u672A\u6765\u6765\u4FDD\u62A4\u8BAD\u7EC3\u5BB6\u3002\u5982\u679C\u5B83\u611F\u5230\u8BAD\u7EC3\u5BB6\u6709\u5371\u9669\uFF0C\u5C31\u4F1A\u7206\u53D1\u51FA\u5168\u90E8\u7CBE\u795E\u529B\u521B\u9020\u9ED1\u6D1E\u3002", evo: [282] },
  302: { name: "\u52FE\u9B42\u773C", nameEn: "Sableye", types: ["Dark", "Ghost"], stats: [50, 75, 75, 65, 65, 50], h: 0.5, w: 11, ab: "\u6076\u4F5C\u5267\u4E4B\u5FC3", desc: "\u5C45\u4F4F\u5728\u9ED1\u6697\u7684\u6D1E\u7A74\u6DF1\u5904\u3002\u4F1A\u7528\u9510\u5229\u7684\u722A\u5B50\u6316\u6398\u5B9D\u77F3\uFF0C\u7531\u4E8E\u5E38\u5E74\u4EE5\u5B9D\u77F3\u4E3A\u98DF\uFF0C\u53CC\u773C\u53D8\u6210\u4E86\u5B9D\u77F3\u6A21\u6837\u3002", evo: [302] },
  382: { name: "\u76D6\u6B27\u5361", nameEn: "Kyogre", types: ["Water"], stats: [100, 100, 90, 150, 140, 90], h: 4.5, w: 352, ab: "\u964D\u96E8", desc: "\u795E\u8BDD\u4E2D\u521B\u9020\u6D77\u6D0B\u7684\u8D85\u53E4\u4EE3\u795E\u5947\u5B9D\u8D1D\u3002\u636E\u8BF4\u5B83\u80FD\u7528\u5E9E\u5927\u7684\u964D\u96E8\u906E\u853D\u5929\u7A7A\uFF0C\u8BA9\u4E16\u754C\u6C6A\u6D0B\u4E00\u7247\u3002", evo: [382] },
  383: { name: "\u56FA\u62C9\u591A", nameEn: "Groudon", types: ["Ground"], stats: [100, 150, 140, 100, 90, 90], h: 3.5, w: 950, ab: "\u65E5\u7167", desc: "\u795E\u8BDD\u4E2D\u521B\u9020\u5927\u5730\u7684\u8D85\u53E4\u4EE3\u795E\u5947\u5B9D\u8D1D\u3002\u62E5\u6709\u70D8\u5E72\u7A7A\u6C14\u8BA9\u96E8\u4E91\u6D88\u6563\u7684\u72C2\u66B4\u529B\u91CF\uFF0C\u66FE\u4E0E\u76D6\u6B27\u5361\u6B7B\u6597\u3002", evo: [383] },
  384: { name: "\u70C8\u7A7A\u5750", nameEn: "Rayquaza", types: ["Dragon", "Flying"], stats: [105, 150, 90, 150, 90, 95], h: 7, w: 206.5, ab: "\u6C14\u95F8", desc: "\u957F\u5E74\u5C45\u4F4F\u5728\u81ED\u6C27\u5C42\u4E2D\u7684\u8FDC\u53E4\u5DE8\u9F99\u3002\u5F53\u8D85\u53E4\u4EE3\u795E\u5947\u5B9D\u8D1D\u76D6\u6B27\u5361\u4E0E\u56FA\u62C9\u591A\u4E89\u6597\u65F6\uFF0C\u5B83\u4F1A\u964D\u4E34\u5E73\u606F\u5176\u6012\u706B\u3002", evo: [384] },
  // --- Gen 4 ---
  387: { name: "\u8349\u82D7\u9F9F", nameEn: "Turtwig", types: ["Grass"], stats: [55, 68, 64, 45, 55, 31], h: 0.4, w: 10.2, ab: "\u8302\u76DB", desc: "\u80CC\u4E0A\u7684\u7532\u58F3\u662F\u7531\u6CE5\u571F\u5F62\u6210\u7684\uFF0C\u5982\u679C\u559D\u4E86\u6C34\uFF0C\u7532\u58F3\u4F1A\u53D8\u5F97\u66F4\u786C\u3002\u5934\u9876\u7684\u5C0F\u53F6\u7247\u80FD\u8FDB\u884C\u5149\u5408\u4F5C\u7528\u3002", evo: [387, 388, 389] },
  388: { name: "\u6811\u6797\u9F9F", nameEn: "Grotle", types: ["Grass"], stats: [75, 89, 85, 55, 65, 36], h: 1.1, w: 97, ab: "\u8302\u76DB", desc: "\u80CC\u4E0A\u751F\u957F\u7740\u5C0F\u704C\u6728\uFF0C\u4F1A\u7ED3\u51FA\u7F8E\u5473\u7684\u6D46\u679C\u3002\u4E3A\u4E86\u5BFB\u627E\u5E72\u51C0\u7684\u5730\u4E0B\u6C34\u6E90\uFF0C\u5B83\u4F1A\u5728\u68EE\u6797\u91CC\u957F\u9014\u8DCB\u6D89\u3002", evo: [387, 388, 389] },
  389: { name: "\u571F\u53F0\u9F9F", nameEn: "Torterra", types: ["Grass", "Ground"], stats: [95, 109, 105, 75, 85, 56], h: 2.2, w: 310, ab: "\u8302\u76DB", desc: "\u80CC\u4E0A\u6709\u4E00\u68F5\u53C2\u5929\u5927\u6811\uFF0C\u5C0F\u795E\u5947\u5B9D\u8D1D\u4F1A\u805A\u96C6\u5728\u5B83\u7684\u80CC\u4E0A\u7B51\u5DE2\u3002\u5176\u5E9E\u5927\u7684\u8EAB\u8EAF\u72B9\u5982\u79FB\u52A8\u7684\u5FAE\u7F29\u9646\u5730\u3002", evo: [387, 388, 389] },
  390: { name: "\u5C0F\u706B\u7130\u7334", nameEn: "Chimchar", types: ["Fire"], stats: [44, 58, 44, 58, 44, 61], h: 0.5, w: 6.2, ab: "\u731B\u706B", desc: "\u5C3E\u5DF4\u4E0A\u7684\u706B\u7130\u662F\u4EE5\u8179\u90E8\u7684\u71C3\u6C14\u4E3A\u71C3\u6599\u7684\u3002\u7761\u89C9\u65F6\u4E3A\u4E86\u9632\u6B62\u5F15\u71C3\u5468\u56F4\uFF0C\u5B83\u4F1A\u7184\u706D\u5C3E\u5DF4\u4E0A\u7684\u706B\u3002", evo: [390, 391, 392] },
  391: { name: "\u731B\u706B\u7334", nameEn: "Monferno", types: ["Fire", "Fighting"], stats: [64, 78, 52, 78, 52, 81], h: 0.9, w: 22, ab: "\u731B\u706B", desc: "\u4F1A\u901A\u8FC7\u8BA9\u5C3E\u5DF4\u4E0A\u7684\u706B\u7130\u8D8A\u70E7\u8D8A\u731B\u6765\u8BA9\u81EA\u5DF1\u7684\u6218\u6597\u4F53\u80FD\u6781\u5927\u63D0\u5347\u3002\u64C5\u957F\u5229\u7528\u5929\u82B1\u677F\u548C\u5899\u58C1\u8FDB\u884C\u7A7A\u6218\u3002", evo: [390, 391, 392] },
  392: { name: "\u70C8\u7130\u7334", nameEn: "Infernape", types: ["Fire", "Fighting"], stats: [76, 104, 71, 104, 71, 108], h: 1.2, w: 55, ab: "\u731B\u706B", desc: "\u5934\u4E0A\u71C3\u70E7\u7740\u6C38\u4E0D\u7184\u706D\u7684\u7EA2\u83B2\u4E4B\u706B\u3002\u80FD\u4F7F\u51FA\u7ED3\u5408\u4E86\u624B\u811A\u5E76\u7528\u7684\u72EC\u7279\u592A\u6781\u62F3\u683C\u6597\u672F\uFF0C\u901F\u5EA6\u5947\u5FEB\u3002", evo: [390, 391, 392] },
  393: { name: "\u6CE2\u52A0\u66FC", nameEn: "Piplup", types: ["Water"], stats: [53, 51, 53, 61, 56, 40], h: 0.4, w: 5.2, ab: "\u6FC0\u6D41", desc: "\u81EA\u5C0A\u5FC3\u6781\u5F3A\uFF0C\u8BA8\u538C\u63A5\u53D7\u522B\u4EBA\u7684\u65BD\u820D\u3002\u8EAB\u4E0A\u539A\u539A\u7684\u7FBD\u6BDB\u80FD\u5F7B\u5E95\u9694\u7EDD\u6765\u81EA\u6781\u5730\u7684\u4E25\u5BD2\u3002", evo: [393, 394, 395] },
  394: { name: "\u6CE2\u7687\u5B50", nameEn: "Prinplup", types: ["Water"], stats: [64, 66, 68, 81, 76, 50], h: 0.8, w: 23, ab: "\u6FC0\u6D41", desc: "\u72EC\u81EA\u751F\u6D3B\u5728\u51B0\u5DDD\u4E0A\uFF0C\u7EDD\u4E0D\u4E0E\u540C\u4F34\u62B1\u56E2\u3002\u5B83\u90A3\u53CC\u575A\u786C\u5982\u94A2\u7684\u7FC5\u8180\u4E00\u51FB\u5C31\u80FD\u62BD\u98DE\u6700\u7C97\u7684\u677E\u6811\u3002", evo: [393, 394, 395] },
  395: { name: "\u5E1D\u738B\u62FF\u6CE2", nameEn: "Empoleon", types: ["Water", "Steel"], stats: [84, 86, 88, 111, 101, 60], h: 1.7, w: 84.5, ab: "\u6FC0\u6D41", desc: "\u5634\u5DF4\u4E0A\u7684\u91D1\u8272\u9762\u7F69\u662F\u5E1D\u738B\u7684\u8C61\u5F81\u3002\u5B83\u7684\u7FC5\u8180\u8FB9\u7F18\u6781\u5176\u950B\u5229\uFF0C\u80FD\u50CF\u88C1\u7EB8\u5200\u4E00\u6837\u8F7B\u677E\u5207\u5F00\u6D6E\u51B0\u3002", evo: [393, 394, 395] },
  448: { name: "\u8DEF\u5361\u5229\u6B27", nameEn: "Lucario", types: ["Fighting", "Steel"], stats: [70, 110, 70, 115, 70, 90], h: 1.2, w: 54, ab: "\u4E0D\u5C48\u4E4B\u5FC3", desc: "\u80FD\u8BFB\u53D6\u6240\u6709\u751F\u7269\u53D1\u51FA\u7684\u795E\u5723\u2018\u6CE2\u5BFC\u2019\u3002\u5B83\u53EF\u4EE5\u901A\u8FC7\u8BFB\u53D6\u6CE2\u5BFC\u6765\u7406\u89E3\u4EBA\u7C7B\u7684\u8BED\u8A00\u548C\u60C5\u7EEA\uFF0C\u6218\u6597\u6781\u5177\u8C0B\u7565\u3002", evo: [448] },
  493: { name: "\u963F\u5C14\u5B99\u65AF", nameEn: "Arceus", types: ["Normal"], stats: [120, 120, 120, 120, 120, 120], h: 3.2, w: 320, ab: "\u591A\u5C5E\u6027", desc: "\u4F20\u8BF4\u662F\u4ECE\u5B87\u5B99\u8BDE\u751F\u524D\u7684\u6DF7\u6C8C\u865A\u65E0\u4E4B\u86CB\u4E2D\u5B75\u5316\u51FA\u6765\u7684\u795E\u5947\u5B9D\u8D1D\uFF0C\u7528\u5176\u5343\u53EA\u624B\u521B\u9020\u4E86\u6574\u4E2A\u4E16\u754C\u3002", evo: [493] },
  // --- Gen 6 ---
  656: { name: "\u5471\u5471\u6CE1\u86D9", nameEn: "Froakie", types: ["Water"], stats: [41, 56, 40, 62, 44, 71], h: 0.3, w: 7, ab: "\u6FC0\u6D41", desc: "\u4ECE\u80F8\u53E3\u548C\u80CC\u90E8\u55B7\u5C04\u51FA\u7684\u7EC6\u817B\u6CE1\u6CAB\u80FD\u4FDD\u62A4\u76AE\u80A4\uFF0C\u5E76\u80FD\u906E\u853D\u5BF9\u624B\u7684\u89C6\u7EBF\u4EE5\u8FDB\u884C\u5947\u88AD\u3002", evo: [656, 657, 658] },
  657: { name: "\u5471\u5934\u86D9", nameEn: "Frogadier", types: ["Water"], stats: [54, 63, 52, 83, 56, 97], h: 0.6, w: 10.9, ab: "\u6FC0\u6D41", desc: "\u80FD\u7528\u9AD8\u8D85\u7684\u6295\u63B7\u6280\u5DE7\u5C04\u51FA\u5305\u88F9\u7740\u5C0F\u77F3\u5B50\u7684\u7C98\u6027\u6CE1\u6CAB\u3002\u5176\u5F39\u8DF3\u529B\u60CA\u4EBA\uFF0C\u80FD\u8F7B\u677E\u8D8A\u8FC7\u53C2\u5929\u5927\u6811\u3002", evo: [656, 657, 658] },
  658: { name: "\u7532\u8D3A\u5FCD\u86D9", nameEn: "Greninja", types: ["Water", "Dark"], stats: [72, 95, 67, 103, 71, 122], h: 1.5, w: 40, ab: "\u7F81\u7ECA\u53D8\u8EAB", desc: "\u50CF\u5FCD\u8005\u4E00\u6837\u6084\u65E0\u58F0\u606F\u5730\u5728\u6697\u5F71\u4E2D\u73B0\u8EAB\u3002\u80FD\u5C06\u6C34\u538B\u7F29\u5E76\u9AD8\u901F\u65CB\u8F6C\uFF0C\u5236\u9020\u51FA\u8FDE\u91D1\u5C5E\u90FD\u80FD\u5207\u65AD\u7684\u6C34\u624B\u91CC\u5251\u3002", evo: [656, 657, 658] },
  718: { name: "\u57FA\u683C\u5C14\u5FB7", nameEn: "Zygarde", types: ["Dragon", "Ground"], stats: [108, 100, 121, 81, 95, 95], h: 5, w: 305, ab: "\u6C14\u573A\u7834\u574F", desc: "\u5728\u6DF1\u9083\u7684\u6D1E\u7A9F\u6DF1\u5904\u9759\u9759\u5C45\u4F4F\u3002\u5F53\u5361\u6D1B\u65AF\u5730\u533A\u7684\u751F\u6001\u7CFB\u7EDF\u5D29\u574F\u65F6\u5C31\u4F1A\u73B0\u8EAB\uFF0C\u5E76\u5C55\u73B0\u5176\u76D1\u7763\u751F\u6001\u7CFB\u7EDF\u5E73\u8861\u7684\u795E\u79D8\u4F1F\u529B\u3002", evo: [718] },
  // --- Gen 7 ---
  800: { name: "\u5948\u514B\u6D1B\u5179\u739B", nameEn: "Necrozma", types: ["Psychic"], stats: [97, 107, 101, 127, 89, 79], h: 2.4, w: 230, ab: "\u68F1\u955C\u88C5\u7532", desc: "\u4E00\u76F4\u6C89\u7761\u5728\u5730\u4E0B\u3002\u5B83\u88AB\u8BA4\u4E3A\u662F\u5728\u8FDC\u53E4\u65F6\u671F\u4ECE\u5F02\u4E16\u754C\u6765\u5230\u8FD9\u91CC\u7684\u5B9D\u53EF\u68A6\u3002\u80FD\u591F\u5438\u6536\u5149\u4F5C\u4E3A\u80FD\u91CF\uFF0C\u5E76\u4ECE\u5168\u8EAB\u5C04\u51FA\u5177\u6709\u5F3A\u529B\u7A7F\u900F\u529B\u7684\u6FC0\u5149\u3002", evo: [800] },
  // --- Gen 9 ---
  1007: { name: "\u6545\u52D2\u987F", nameEn: "Koraidon", types: ["Fighting", "Dragon"], stats: [100, 135, 115, 85, 100, 135], h: 2.5, w: 303, ab: "\u7EEF\u7EA2\u4E4B\u7FFC", desc: "\u53E4\u8001\u800C\u795E\u79D8\u7684\u7FFC\u9F99\u795E\u5947\u5B9D\u8D1D\u3002\u62E5\u6709\u80FD\u5F92\u624B\u6495\u88C2\u865A\u7A7A\u7684\u8D85\u5F3A\u8089\u4F53\uFF0C\u5728\u5927\u5730\u4E0A\u4EE5\u72C2\u66B4\u7684\u901F\u5EA6\u5954\u9A70\u3002", evo: [1007] },
  1008: { name: "\u5BC6\u52D2\u987F", nameEn: "Miraidon", types: ["Electric", "Dragon"], stats: [100, 85, 100, 135, 115, 135], h: 2.8, w: 240, ab: "\u5F3A\u5B50\u5F15\u64CE", desc: "\u6765\u81EA\u672A\u6765\u7684\u9AD8\u79D1\u6280\u86C7\u5F62\u795E\u5947\u5B9D\u8D1D\u3002\u4F53\u5185\u5145\u6EE1\u4E86\u65E0\u9650\u7684\u7B49\u79BB\u5B50\u80FD\u91CF\uFF0C\u5176\u95EA\u7535\u80FD\u77AC\u95F4\u5C06\u5DE8\u77F3\u6C7D\u5316\u3002", evo: [1008] }
};
var CHINESE_NAME_OVERRIDES = {
  199: "\u5446\u5446\u738B",
  // Factually Slowking (#199); was mislabeled 河马王 (#80 Slowbro)
  233: "\u591A\u8FB9\u517D\u2161",
  // Mismatched as '3D龙II'
  287: "\u61D2\u4EBA\u736D",
  // Mismatched as '懒人翁'
  297: "\u94C1\u638C\u529B\u58EB",
  // Mismatched as '超力王' (user refers to this as '大力王')
  302: "\u52FE\u9B42\u773C",
  422: "\u65E0\u58F3\u6D77\u5154",
  // Mismatched as '无壳海牛'
  423: "\u6D77\u5154\u517D",
  // Mismatched as '海牛兽'
  440: "\u5C0F\u798F\u86CB",
  // Mismatched as '好运蛋'
  464: "\u8D85\u7532\u72C2\u7280",
  // Mismatched as '超铁暴龙'
  467: "\u9E2D\u5634\u708E\u517D",
  // Mismatched as '鸭嘴焰龙'
  469: "\u8FDC\u53E4\u5DE8\u8713",
  // Mismatched as '梅卡阳玛'
  474: "\u591A\u8FB9\u517D\uFF3A",
  // Mismatched as '3D龙Z'
  477: "\u9ED1\u591C\u9B54\u7075",
  // Mismatched as '夜黑魔人'
  484: "\u5E15\u8DEF\u5947\u4E9A",
  // Mismatched as '帕路奇犽'
  643: "\u83B1\u5E0C\u62C9\u59C6",
  // Mismatched as '雷希拉姆'
  691: "\u6BD2\u85FB\u9F99",
  // Mismatched as '毒早龙'
  695: "\u5149\u7535\u4F1E\u8725",
  // Mismatched as '电伞查特'
  701: "\u6454\u89D2\u9E70\u4EBA",
  // Mismatched as '战斗飞鸟'
  800: "\u5948\u514B\u6D1B\u5179\u739B",
  801: "\u739B\u673A\u96C5\u5A1C",
  // Mismatched with Traditional characters '瑪機雅娜'
  // Additional Traditional-Chinese (Taiwan) → Simplified official (Mainland) corrections
  83: "\u8471\u6E38\u5175",
  // Was '大葱鸭'
  146: "\u70C8\u7130\u9E1F",
  // Was '火焰鸟'
  470: "\u53F6\u4F0A\u5E03",
  // Was '叶精灵'
  471: "\u51B0\u4F0A\u5E03",
  // Was '冰精灵'
  700: "\u4ED9\u5B50\u4F0A\u5E03"
  // Was '仙子精灵'
};
function getProceduralPokemon(id, gen) {
  const seed = id * 543.21;
  const rand = () => {
    const x = Math.sin(seed + Math.sin(id)) * 1e4;
    return x - Math.floor(x);
  };
  const typesList = Object.keys(TYPE_MAP);
  const t1 = typesList[Math.floor(rand() * typesList.length)];
  let t2 = "";
  if (rand() > 0.5) {
    const remainingTypes = typesList.filter((t) => t !== t1);
    t2 = remainingTypes[Math.floor(rand() * remainingTypes.length)];
  }
  const fallbackTypes = t2 ? [t1, t2] : [t1];
  const correctTypes = pokemon_types_default[String(id)];
  const types = correctTypes && correctTypes.length > 0 ? correctTypes : fallbackTypes;
  const typeNamesZh = {
    Normal: { pre: ["\u561F", "\u5361", "\u5947", "\u5495", "\u561F\u561F", "\u5C0F"], suf: ["\u517D", "\u4ED4", "\u5154", "\u732B", "\u9F20"] },
    Fire: { pre: ["\u706B", "\u70C8", "\u708E", "\u7194", "\u71C3", "\u7206"], suf: ["\u72AC", "\u9A7C", "\u9E21", "\u72EE", "\u96C0"] },
    Water: { pre: ["\u6C34", "\u96E8", "\u6F9C", "\u78A7", "\u6D9B", "\u6D77"], suf: ["\u9CC4", "\u9C7C", "\u9CB8", "\u9E2D", "\u86D9"] },
    Grass: { pre: ["\u8349", "\u7EFF", "\u53F6", "\u840C", "\u85E4", "\u6728"], suf: ["\u86C7", "\u82B1", "\u9E7F", "\u523A", "\u82BD"] },
    Electric: { pre: ["\u7535", "\u95EA", "\u96F7", "\u9706", "\u78C1"], suf: ["\u9F20", "\u732B", "\u9E1F", "\u7403", "\u86DB"] },
    Ice: { pre: ["\u51B0", "\u96EA", "\u971C", "\u5BD2", "\u6676"], suf: ["\u72D0", "\u718A", "\u8C79", "\u71D5", "\u6D77\u8C79"] },
    Fighting: { pre: ["\u683C", "\u6B66", "\u6597", "\u521A", "\u72C2"], suf: ["\u733F", "\u718A", "\u87F9", "\u90CE", "\u738B"] },
    Poison: { pre: ["\u6BD2", "\u874E", "\u7634", "\u96FE", "\u86C7"], suf: ["\u86DB", "\u86FE", "\u87FE", "\u6CE5", "\u874E"] },
    Ground: { pre: ["\u5730", "\u5CA9", "\u6C99", "\u5C18", "\u6398"], suf: ["\u9F20", "\u9CC4", "\u7532", "\u874E", "\u9F99"] },
    Flying: { pre: ["\u98DE", "\u7FD4", "\u7FFC", "\u7FBD", "\u7A7A"], suf: ["\u9E70", "\u96C0", "\u71D5", "\u96D5", "\u8760"] },
    Psychic: { pre: ["\u5FF5", "\u5E7B", "\u777F", "\u667A", "\u5FC3"], suf: ["\u5076", "\u72D0", "\u9C7C", "\u55B5", "\u9B54"] },
    Bug: { pre: ["\u866B", "\u7532", "\u8424", "\u8776", "\u86F9"], suf: ["\u8702", "\u87B3", "\u8749", "\u86FE", "\u86DB"] },
    Rock: { pre: ["\u5CA9", "\u77F3", "\u77F6", "\u77FF", "\u78CA"], suf: ["\u86C7", "\u87F9", "\u9F9F", "\u5DE8\u4EBA", "\u517D"] },
    Ghost: { pre: ["\u9B3C", "\u5E7D", "\u5F71", "\u51A5", "\u9B42"], suf: ["\u706F", "\u5076", "\u68FA", "\u59EC", "\u9B45"] },
    Dragon: { pre: ["\u9F99", "\u9CDE", "\u86DF", "\u70BD", "\u82CD"], suf: ["\u517D", "\u7FFC", "\u7259", "\u96D5", "\u738B"] },
    Steel: { pre: ["\u94A2", "\u94C1", "\u94E0", "\u5203", "\u950B"], suf: ["\u5175", "\u8681", "\u602A", "\u9F7F", "\u7532"] },
    Fairy: { pre: ["\u5996", "\u59EC", "\u68A6", "\u4ED9", "\u67D4"], suf: ["\u7CBE", "\u8776", "\u5E03", "\u9E1F", "\u7F8A"] }
  };
  const styleZh = typeNamesZh[t1] || typeNamesZh.Normal;
  const fallbackP1 = styleZh.pre[Math.floor(rand() * styleZh.pre.length)];
  const fallbackS1 = styleZh.suf[Math.floor(rand() * styleZh.suf.length)];
  let name = `${fallbackP1}${fallbackS1}`;
  const enPrefixes = ["Spark", "Aqua", "Leaf", "Pyro", "Chrono", "Terra", "Frost", "Tox", "Geo", "Gale", "Psy", "Chitin", "Onyx", "Specter", "Draco", "Ferro", "Pix"];
  const enSuffixes = ["site", "neon", "aur", "odon", "or", "ax", "ix", "ing", "oon", "eus", "ion", "em", "ius", "ore", "on", "ar", "is"];
  const fallbackEnPre = enPrefixes[Math.floor(rand() * enPrefixes.length)];
  const fallbackEnSuf = enSuffixes[Math.floor(rand() * enSuffixes.length)];
  let nameEn = `${fallbackEnPre}${fallbackEnSuf}`;
  try {
    const pkgName = import_pokemon.default.getName(id, "zh-Hans");
    const pkgNameEn = import_pokemon.default.getName(id, "en");
    if (pkgName) name = pkgName;
    if (pkgNameEn) nameEn = pkgNameEn;
  } catch (e) {
  }
  if (CHINESE_NAME_OVERRIDES[id]) {
    name = CHINESE_NAME_OVERRIDES[id];
  }
  const isLegendaryRange = id === 249 || id === 250 || id === 382 || id === 383 || id === 384 || id === 483 || id === 484 || id === 487 || id === 493 || id === 643 || id === 644 || id === 646 || id === 716 || id === 717 || id === 718 || id === 791 || id === 792 || id === 888 || id === 889 || id === 890 || id === 1007 || id === 1008;
  const baseVal = isLegendaryRange ? 90 : 45 + Math.floor(rand() * 45);
  const stats = [
    baseVal + Math.floor(rand() * 50),
    baseVal + Math.floor(rand() * 55),
    baseVal + Math.floor(rand() * 50),
    baseVal + Math.floor(rand() * 55),
    baseVal + Math.floor(rand() * 50),
    baseVal + Math.floor(rand() * 60)
  ];
  const h = Math.round((0.3 + rand() * 2.2) * 10) / 10;
  const w = Math.round((2 + rand() * 150) * 10) / 10;
  const abilities = ["\u538B\u8FEB\u611F (Pressure)", "\u907F\u96F7\u9488 (Lightning Rod)", "\u6BC5\u529B (Guts)", "\u575A\u786C\u8111\u888B (Rock Head)", "\u6280\u672F\u9AD8\u624B (Technician)", "\u9510\u5229\u76EE\u5149 (Keen Eye)", "\u731B\u706B (Blaze)", "\u6FC0\u6D41 (Torrent)", "\u8302\u76DB (Overgrow)"];
  const ab = abilities[Math.floor(rand() * abilities.length)];
  const typeDescriptions = {
    Normal: [
      `\u6027\u683C\u6E29\u548C\uFF0C\u5728\u68EE\u6797\u4E0E\u539F\u91CE\u4E2D\u968F\u5904\u53EF\u89C1\uFF0C\u4F9D\u9760\u654F\u9510\u7684\u55C5\u89C9\u548C\u7075\u6D3B\u7684\u52A8\u4F5C\u6765\u751F\u6D3B\u3002`,
      `\u6709\u7740\u6781\u5F3A\u7684\u9002\u5E94\u80FD\u529B\u3002\u5373\u4F7F\u5728\u6076\u52A3\u7684\u73AF\u5883\u4E0B\uFF0C\u4E5F\u80FD\u591F\u901A\u8FC7\u6539\u53D8\u996E\u98DF\u548C\u7761\u7720\u4E60\u60EF\u8F7B\u677E\u751F\u5B58\u4E0B\u6765\u3002`,
      `\u597D\u5947\u5FC3\u975E\u5E38\u65FA\u76DB\u3002\u559C\u6B22\u6536\u96C6\u4EAE\u6676\u6676\u7684\u5706\u6DA6\u5C0F\u77F3\u5934\u85CF\u8FDB\u81EA\u5DF1\u7684\u79D8\u5BC6\u5DE2\u7A74\u91CC\u3002`
    ],
    Fire: [
      `\u4F53\u5185\u8574\u542B\u7740\u718A\u718A\u71C3\u70E7\u7684\u706B\u7130\u888B\u3002\u5174\u594B\u6216\u53D1\u6012\u65F6\uFF0C\u4F1A\u4ECE\u53E3\u4E2D\u55B7\u51FA\u70BD\u70ED\u7684\u706B\u82B1\u548C\u6EDA\u70EB\u7684\u6D53\u70DF\u3002`,
      `\u559C\u6B22\u751F\u6D3B\u5728\u9633\u5149\u5145\u8DB3\u7684\u5730\u65B9\u6216\u5E72\u71E5\u7684\u706B\u5C71\u5730\u5E26\u3002\u4F53\u8868\u6E29\u5EA6\u6781\u9AD8\uFF0C\u5728\u5BD2\u51B7\u7684\u5929\u6C14\u91CC\u4F1A\u6563\u53D1\u6E29\u6696\u7684\u70ED\u6C14\u3002`,
      `\u5C3E\u90E8\u6216\u80CC\u90E8\u751F\u6709\u7279\u6B8A\u7684\u706B\u7130\u5668\u5B98\uFF0C\u5176\u71C3\u70E7\u7684\u731B\u70C8\u7A0B\u5EA6\u4EE3\u8868\u7740\u5B83\u7684\u751F\u547D\u529B\u548C\u5F53\u4E0B\u7684\u7CBE\u795E\u72B6\u6001\u3002`
    ],
    Water: [
      `\u5E38\u5E74\u6816\u606F\u5728\u6E05\u6F88\u7684\u6EAA\u6D41\u6216\u5BBD\u9614\u7684\u6D77\u6E7E\u4E2D\u3002\u5177\u6709\u6781\u4F73\u7684\u6F5C\u6C34\u5929\u8D4B\uFF0C\u80FD\u5728\u6C34\u4E2D\u7075\u5DE7\u5730\u6539\u53D8\u6E38\u52A8\u65B9\u5411\u3002`,
      `\u4F53\u8868\u8986\u76D6\u7740\u4E00\u5C42\u6E7F\u6DA6\u7684\u6C34\u819C\uFF0C\u7528\u4EE5\u5728\u9646\u5730\u4E0A\u4FDD\u6301\u6C34\u5206\u3002\u5B83\u7684\u816E\u90E8\u80FD\u591F\u9AD8\u6548\u8FC7\u6EE4\u6C34\u4E2D\u7684\u6C27\u6C14\u3002`,
      `\u4E2A\u6027\u6E29\u987A\u7EAF\u771F\uFF0C\u5728\u6C34\u4E2D\u6E38\u6CF3\u65F6\u901F\u5EA6\u6781\u5FEB\uFF0C\u8EAB\u4E0A\u7684\u4EAE\u4E3D\u8272\u6CFD\u4F7F\u5176\u6210\u4E3A\u6E05\u6F88\u6E56\u6CCA\u4E2D\u7684\u7F8E\u4E3D\u98CE\u666F\u3002`
    ],
    Grass: [
      `\u4F53\u5185\u751F\u6709\u7EFF\u8272\u7684\u53F6\u7EFF\u4F53\uFF0C\u80FD\u591F\u901A\u8FC7\u5438\u6536\u5145\u8DB3\u7684\u9633\u5149\u6765\u8FDB\u884C\u5149\u5408\u4F5C\u7528\u4EE5\u8865\u5145\u4F53\u529B\u3002`,
      `\u5BF9\u81EA\u7136\u751F\u6001\u6781\u4E3A\u654F\u611F\u3002\u6BCF\u5F53\u5927\u81EA\u7136\u53D7\u5230\u6C61\u67D3\u65F6\uFF0C\u5B83\u5934\u9876\u6216\u80CC\u90E8\u7684\u53F6\u7247\u5C31\u4F1A\u5FAE\u5FAE\u6CDB\u9EC4\u840E\u7F29\u3002`,
      `\u80FD\u591F\u4E0E\u68EE\u6797\u4E2D\u7684\u690D\u7269\u4EA7\u751F\u5171\u9E23\u3002\u6563\u53D1\u51FA\u7684\u6E05\u751C\u82B1\u9999\u80FD\u591F\u629A\u5E73\u5468\u56F4\u91CE\u751F\u5B9D\u53EF\u68A6\u7684\u66B4\u8E81\u60C5\u7EEA\u3002`
    ],
    Electric: [
      `\u8138\u988A\u6216\u5C3E\u90E8\u751F\u6709\u7CBE\u5DE7\u7684\u84C4\u7535\u888B\u3002\u5728\u96F7\u96E8\u5929\u6C14\u91CC\uFF0C\u4F1A\u722C\u5230\u9AD8\u5904\u4E3B\u52A8\u8FCE\u63A5\u843D\u7535\u4EE5\u5145\u76C8\u4F53\u5185\u7684\u7535\u80FD\u3002`,
      `\u80FD\u591F\u81EA\u7531\u64CD\u63A7\u9AD8\u538B\u7535\u6D41\u3002\u5728\u9047\u5230\u5371\u9669\u65F6\uFF0C\u4F1A\u901A\u8FC7\u91CA\u653E\u4EAE\u84DD\u8272\u7684\u7535\u706B\u82B1\u5A01\u6151\u5E76\u9EBB\u75F9\u5BF9\u624B\u3002`,
      `\u4F53\u5185\u7684\u9759\u7535\u80FD\u91CF\u4F1A\u56E0\u60C5\u7EEA\u6CE2\u52A8\u800C\u4EA7\u751F\u6CE2\u52A8\u3002\u5F53\u5B83\u5F00\u5FC3\u65F6\uFF0C\u5468\u56F4\u7684\u7A7A\u6C14\u4E2D\u4F1A\u9690\u7EA6\u4F20\u6765\u567C\u556A\u7684\u7535\u6D41\u58F0\u3002`
    ],
    Ice: [
      `\u6816\u606F\u5728\u5E38\u5E74\u79EF\u96EA\u4E0D\u5316\u7684\u6781\u5BD2\u96EA\u5C71\u4E0A\u3002\u80FD\u591F\u5C06\u5468\u56F4\u7684\u7A7A\u6C14\u77AC\u95F4\u51DD\u7ED3\u6210\u575A\u786C\u5254\u900F\u7684\u51B0\u6676\u4FDD\u62A4\u81EA\u5DF1\u3002`,
      `\u62E5\u6709\u6297\u5BD2\u51B7\u5916\u58F3\uFF0C\u80FD\u5F7B\u5E95\u9694\u7EDD\u98CE\u96EA\u4FB5\u88AD\u3002\u547C\u51FA\u7684\u767D\u96FE\u53EF\u4EE5\u77AC\u95F4\u8BA9\u4E00\u5C0F\u7247\u6C34\u9762\u5B8C\u5168\u7ED3\u51B0\u3002`,
      `\u8EAB\u4F53\u8868\u9762\u8986\u76D6\u7740\u4E00\u5C42\u8584\u51B0\uFF0C\u80FD\u591F\u5728\u51B0\u9762\u4E0A\u81EA\u5982\u6ED1\u884C\uFF0C\u8EAB\u59FF\u8F7B\u76C8\u654F\u9510\u3002`
    ],
    Fighting: [
      `\u5929\u751F\u70ED\u7231\u953B\u70BC\uFF0C\u4F1A\u901A\u8FC7\u5728\u7011\u5E03\u4E0B\u4FEE\u884C\u6216\u642C\u8FD0\u91CD\u77F3\u6765\u4E0D\u65AD\u78E8\u783A\u81EA\u5DF1\u7684\u808C\u8089\u548C\u683C\u6597\u6280\u5DE7\u3002`,
      `\u62E5\u6709\u4E0D\u6298\u4E0D\u6320\u7684\u575A\u97E7\u6597\u5FD7\u3002\u65E0\u8BBA\u9762\u5BF9\u591A\u4E48\u5F3A\u5927\u7684\u5BF9\u624B\uFF0C\u90FD\u4E00\u5B9A\u4F1A\u6602\u9996\u503E\u80F8\u5730\u53D1\u8D77\u5802\u5802\u6B63\u6B63\u7684\u6311\u6218\u3002`,
      `\u53CC\u62F3\u6216\u53CC\u817F\u5F3A\u5065\u6709\u529B\uFF0C\u5176\u60CA\u4EBA\u7684\u7206\u53D1\u529B\u751A\u81F3\u80FD\u591F\u4E00\u51FB\u51FB\u788E\u575A\u786C\u7684\u5CA9\u77F3\u548C\u94C1\u677F\u3002`
    ],
    Poison: [
      `\u4F53\u5185\u751F\u6709\u590D\u6742\u7684\u6BD2\u817A\uFF0C\u4F1A\u5206\u6CCC\u51FA\u5177\u6709\u5404\u79CD\u7279\u6B8A\u6C14\u5473\u7684\u6BD2\u6DB2\u3002\u8FD9\u65E2\u662F\u5176\u9632\u5FA1\u624B\u6BB5\u4E5F\u662F\u6355\u98DF\u6280\u5DE7\u3002`,
      `\u901A\u5E38\u751F\u6D3B\u5728\u6F6E\u6E7F\u7684\u6CBC\u6CFD\u6216\u5E7D\u6697\u7684\u4E1B\u6797\u4E2D\u3002\u5176\u6BD2\u6027\u4F1A\u968F\u7740\u5B83\u6240\u6444\u5165\u7684\u5404\u79CD\u91CE\u751F\u8349\u836F\u800C\u53D8\u5F97\u66F4\u5F3A\u3002`,
      `\u5728\u9ED1\u6697\u4E2D\u8EAB\u4F53\u7684\u5F69\u8272\u6591\u7EB9\u4F1A\u6563\u53D1\u51FA\u5FAE\u5FAE\u7684\u5149\u8292\uFF0C\u8B66\u544A\u5468\u56F4\u7684\u5176\u4ED6\u751F\u7269\u4E0D\u8981\u8F7B\u6613\u9760\u8FD1\u3002`
    ],
    Ground: [
      `\u6781\u4E3A\u64C5\u957F\u5728\u5E72\u71E5\u7684\u571F\u58E4\u4E2D\u6316\u6398\u6DF1\u9083\u7684\u96A7\u9053\u3002\u80FD\u901A\u8FC7\u811A\u638C\u611F\u77E5\u5927\u5730\u4E0B\u6DF1\u5904\u4F20\u6765\u7684\u5FAE\u5F31\u98A4\u52A8\u3002`,
      `\u76AE\u80A4\u575A\u97E7\u7C97\u7CD9\uFF0C\u559C\u6B22\u5728\u6C99\u571F\u91CC\u6253\u6EDA\u6765\u6E05\u6D01\u8EAB\u4F53\u5E76\u52A0\u56FA\u9632\u5FA1\uFF0C\u6781\u5EA6\u8BA8\u538C\u8EAB\u4E0A\u6CBE\u5230\u591A\u4F59\u7684\u6C34\u5206\u3002`,
      `\u80FD\u591F\u5728\u5927\u5730\u4E2D\u81EA\u5982\u7A7F\u884C\u3002\u6BCF\u5F53\u53D1\u751F\u5C0F\u5730\u9707\u65F6\uFF0C\u5B83\u5C31\u4F1A\u663E\u5F97\u683C\u5916\u5174\u594B\u5E76\u6765\u5230\u5730\u8868\u6D3B\u52A8\u3002`
    ],
    Flying: [
      `\u62E5\u6709\u6781\u5177\u6D41\u7EBF\u578B\u7684\u4F18\u7F8E\u7FBD\u7FFC\u3002\u80FD\u654F\u9510\u5BDF\u89C9\u6C14\u6D41\u7684\u53D8\u5316\uFF0C\u5E76\u501F\u52A9\u4E0A\u5347\u6C14\u6D41\u8FDB\u884C\u8D85\u957F\u8DDD\u79BB\u7684\u6ED1\u7FD4\u3002`,
      `\u89C6\u529B\u6781\u5176\u654F\u9510\uFF0C\u5373\u4F7F\u5728\u5343\u7C73\u9AD8\u7A7A\u4E2D\u4E5F\u80FD\u591F\u4E00\u773C\u770B\u6E05\u8349\u4E1B\u4E2D\u722C\u884C\u7684\u7EC6\u5C0F\u866B\u7C7B\u3002`,
      `\u53EB\u58F0\u9AD8\u4EA2\u6E05\u8106\uFF0C\u6BCF\u5929\u6E05\u6668\u90FD\u4F1A\u5728\u68EE\u6797\u6700\u9AD8\u7684\u6811\u68A2\u4E0A\u8212\u5C55\u6B4C\u5589\uFF0C\u5BA3\u544A\u65B0\u4E00\u5929\u7684\u5230\u6765\u3002`
    ],
    Psychic: [
      `\u62E5\u6709\u4E0D\u53EF\u601D\u8BAE\u7684\u7CBE\u795E\u63A7\u5236\u8D85\u80FD\u529B\u3002\u95ED\u4E0A\u53CC\u773C\u51A5\u60F3\u65F6\uFF0C\u4F1A\u8BA9\u5468\u56F4\u7684\u7EC6\u5C0F\u77F3\u5757\u548C\u5C0F\u5668\u76BF\u5FAE\u5FAE\u60AC\u6D6E\u3002`,
      `\u8111\u7EC6\u80DE\u6781\u5176\u53D1\u8FBE\uFF0C\u80FD\u591F\u901A\u8FC7\u91CA\u653E\u7279\u6B8A\u8111\u7535\u6CE2\u4E0E\u540C\u4F34\u8FDB\u884C\u5FC3\u7535\u611F\u5E94\uFF0C\u4EE5\u6B64\u5728\u8111\u6D77\u4E2D\u4EA4\u6D41\u3002`,
      `\u5BF9\u73AF\u5883\u4E2D\u7684\u78C1\u573A\u548C\u60C5\u611F\u6781\u5176\u654F\u611F\u3002\u5728\u5E73\u9759\u5B89\u5168\u7684\u73AF\u5883\u4E2D\uFF0C\u5176\u989D\u5934\u6216\u53CC\u7738\u4F1A\u95EA\u70C1\u7740\u6E29\u6696\u7684\u8D85\u80FD\u5FAE\u5149\u3002`
    ],
    Bug: [
      `\u5728\u8302\u5BC6\u7684\u68EE\u6797\u6811\u5E72\u6216\u8349\u53F6\u95F4\u751F\u6D3B\u3002\u901A\u8FC7\u8179\u90E8\u7684\u7EA4\u7EC6\u7ED2\u6BDB\u611F\u77E5\u7A7A\u6C14\u9707\u52A8\uFF0C\u80FD\u8FC5\u901F\u53D1\u73B0\u6F5C\u5728\u7684\u5371\u9669\u3002`,
      `\u6210\u957F\u671F\u6781\u5FEB\uFF0C\u901A\u5E38\u4F1A\u7ED3\u51FA\u575A\u56FA\u7684\u4E1D\u8327\u4FDD\u62A4\u81EA\u5DF1\u3002\u5728\u5FAE\u98CE\u8F7B\u62C2\u7684\u5348\u540E\uFF0C\u4F1A\u6210\u7FA4\u7ED3\u961F\u5730\u5728\u82B1\u4E1B\u95F4\u5B09\u620F\u3002`,
      `\u5177\u6709\u6781\u5F3A\u7684\u6500\u722C\u548C\u5410\u4E1D\u672C\u9886\u3002\u7F16\u7EC7\u51FA\u7684\u86DB\u7F51\u6216\u4E1D\u7EBF\u517C\u5177\u6781\u9AD8\u7684\u5F39\u6027\u548C\u6781\u4F73\u7684\u5FA1\u5BD2\u4FDD\u6696\u6027\u80FD\u3002`
    ],
    Rock: [
      `\u8EAB\u4F53\u7531\u9AD8\u5BC6\u5EA6\u7684\u77FF\u77F3\u4E0E\u575A\u786C\u7684\u5CA9\u5C42\u7D27\u5BC6\u7ED3\u5408\u800C\u6210\u3002\u91CD\u91CF\u60CA\u4EBA\uFF0C\u8D70\u8FC7\u677E\u8F6F\u7684\u571F\u5730\u65F6\u4F1A\u7559\u4E0B\u6DF1\u6DF1\u7684\u8DB3\u8FF9\u3002`,
      `\u901A\u8FC7\u541E\u98DF\u5730\u5E95\u6DF1\u5904\u7684\u7A00\u6709\u77FF\u77F3\u548C\u7279\u6B8A\u6C99\u571F\u6765\u83B7\u5F97\u8425\u517B\uFF0C\u8FD9\u4F1A\u8BA9\u5B83\u8EAB\u4E0A\u7684\u5CA9\u77F3\u5916\u58F3\u53D8\u5F97\u66F4\u52A0\u575A\u97E7\u3002`,
      `\u6027\u683C\u6C89\u7A33\u5185\u655B\uFF0C\u80FD\u50CF\u96D5\u50CF\u822C\u5728\u98CE\u6C99\u8086\u8650\u7684\u539F\u91CE\u4E2D\u4E00\u52A8\u4E0D\u52A8\u5730\u4F2B\u7ACB\u6570\u5929\uFF0C\u6781\u5177\u8010\u5FC3\u3002`
    ],
    Ghost: [
      `\u559C\u6B22\u5728\u9759\u8C27\u65E0\u4EBA\u7684\u6DF1\u591C\u6216\u660F\u6697\u7684\u8001\u65E7\u5EFA\u7B51\u7269\u4E2D\u73B0\u8EAB\u3002\u884C\u52A8\u5B8C\u5168\u6CA1\u6709\u4E00\u4E1D\u58F0\u54CD\uFF0C\u72B9\u5982\u4E00\u56E2\u6F02\u6D6E\u7684\u5F71\u5B50\u3002`,
      `\u64C5\u957F\u6076\u4F5C\u5267\uFF0C\u559C\u6B22\u4ECE\u9634\u5F71\u4E2D\u7A81\u7136\u8DF3\u51FA\u6765\u5413\u552C\u8DEF\u8FC7\u7684\u65C5\u4EBA\uFF0C\u5E76\u4EE5\u6B64\u4E3A\u4E50\u5438\u98DF\u60CA\u8BB6\u548C\u5FEB\u4E50\u7684\u60C5\u611F\u3002`
    ],
    Dragon: [
      `\u4F53\u5185\u6D41\u6DCC\u7740\u53E4\u8001\u795E\u5723\u7684\u9F99\u4E4B\u8840\u8109\u3002\u62E5\u6709\u4EE4\u4EBA\u5FC3\u751F\u656C\u754F\u7684\u5A01\u4E25\u6C14\u52BF\uFF0C\u666E\u901A\u7684\u91CE\u751F\u5B9D\u53EF\u68A6\u4E0D\u6562\u8F7B\u6613\u9760\u8FD1\u3002`,
      `\u667A\u5546\u6781\u9AD8\uFF0C\u5BFF\u547D\u6781\u957F\u3002\u636E\u8BF4\u5B83\u4EEC\u4F1A\u5728\u66B4\u98CE\u96E8\u8086\u8650\u7684\u96F7\u4E91\u4E2D\u81EA\u7531\u7A7F\u68AD\uFF0C\u53D1\u51FA\u9707\u5929\u52A8\u5730\u7684\u60A0\u957F\u5486\u54EE\u3002`,
      `\u81EA\u5C0A\u5FC3\u6781\u5F3A\uFF0C\u53EA\u6709\u5F97\u5230\u5176\u5B9E\u529B\u8BA4\u53EF\u7684\u4F18\u79C0\u8BAD\u7EC3\u5BB6\uFF0C\u624D\u80FD\u591F\u8D62\u5F97\u5B83\u4E00\u751F\u7684\u5FE0\u8BDA\u4E0E\u4FE1\u8D56\u3002`
    ],
    Steel: [
      `\u575A\u786C\u7684\u94A2\u94C1\u5916\u58F3\u4FDD\u62A4\u7740\u5B83\u7684\u5168\u8EAB\uFF0C\u4F7F\u5176\u80FD\u591F\u8F7B\u677E\u62B5\u5FA1\u7EDD\u5927\u591A\u6570\u5E38\u89C4\u7684\u7269\u7406\u653B\u51FB and \u5200\u5203\u3002`,
      `\u5E38\u5E74\u6816\u606F\u5728\u5BCC\u542B\u94C1\u77FF\u7684\u6DF1\u9083\u77FF\u6D1E\u4E2D\u3002\u4F53\u8868\u7684\u91D1\u5C5E\u8272\u6CFD\u4F1A\u968F\u7740\u5B83\u5BF9\u5404\u79CD\u4F18\u8D28\u94C1\u77FF\u7684\u6444\u5165\u800C\u53D8\u5F97\u8D8A\u53D1\u4EAE\u4E3D\u3002`,
      `\u8EAB\u4F53\u5728\u9633\u5149\u4E0B\u4F1A\u53CD\u5C04\u51FA\u8000\u773C\u7684\u91D1\u5C5E\u5149\u6CFD\u3002\u7531\u4E8E\u5176\u5916\u58F3\u6C89\u91CD\uFF0C\u901A\u5E38\u5177\u6709\u6781\u5F3A\u529B\u91CF\u4F46\u901F\u5EA6\u76F8\u5BF9\u7F13\u6162\u3002`
    ],
    Fairy: [
      `\u4F20\u8BF4\u662F\u6708\u5149\u7684\u4F7F\u8005\u3002\u5728\u6EE1\u6708\u4E4B\u591C\uFF0C\u5B83\u4EEC\u4F1A\u5728\u9759\u8C27\u7684\u68EE\u6797\u7A7A\u5730\u4E0A\u56F4\u6210\u5706\u5708\u8DF3\u8D77\u4F18\u96C5\u795E\u79D8\u7684\u821E\u8E48\u3002`,
      `\u6027\u683C\u6781\u5176\u6E29\u67D4\u5584\u826F\uFF0C\u80FD\u591F\u654F\u9510\u5730\u611F\u77E5\u5468\u56F4\u751F\u7269\u5185\u5FC3\u7684\u60B2\u4F24\uFF0C\u5E76\u7528\u5176\u5947\u5999\u7684\u5996\u7CBE\u7C89\u5C18\u629A\u5E73\u5FC3\u7075\u521B\u4F24\u3002`,
      `\u4F53\u8868\u6563\u53D1\u7740\u6DE1\u6DE1\u7684\u751C\u7F8E\u5FAE\u5149\u3002\u636E\u8BF4\u53EA\u8981\u80FD\u591F\u548C\u5B83\u6210\u4E3A\u597D\u670B\u53CB\uFF0C\u4E00\u6574\u5929\u90FD\u4F1A\u88AB\u597D\u8FD0\u548C\u5E78\u798F\u6240\u73AF\u7ED5\u3002`
    ],
    Dark: [
      `\u4E60\u60EF\u5728\u591C\u5E55\u5B8C\u5168\u964D\u4E34\u540E\u5F00\u59CB\u6D3B\u8DC3\u3002\u80FD\u591F\u5728\u51E0\u4E4E\u6CA1\u6709\u4E00\u4E1D\u5149\u7EBF\u7684\u9ED1\u6697\u4E2D\u5B8C\u7F8E\u9690\u85CF\u81EA\u5DF1\u7684\u8EAB\u59FF\u3002`,
      `\u6027\u683C\u51B7\u9759\u800C\u5BCC\u6709\u8C0B\u7565\u3002\u5728\u9762\u5BF9\u5371\u9669\u65F6\uFF0C\u4F1A\u5229\u7528\u5468\u56F4\u590D\u6742\u7684\u9634\u5F71\u73AF\u5883\u548C\u654F\u6377\u7684\u8EAB\u624B\u4E0E\u5BF9\u624B\u8FDB\u884C\u5468\u65CB\u3002`,
      `\u62E5\u6709\u51FA\u8272\u7684\u76F4\u89C9\u3002\u53CC\u773C\u5728\u9ED1\u6697\u4E2D\u4F1A\u95EA\u70C1\u7740\u6DE1\u6DE1\u7684\u91D1\u8272\u6216\u7329\u7EA2\u8272\u5149\u8292\uFF0C\u663E\u5F97\u6781\u5177\u795E\u79D8\u611F\u3002`
    ]
  };
  const primaryType = types[0] || "Normal";
  const sentences = typeDescriptions[primaryType] || typeDescriptions.Normal;
  const sentenceIndex = Math.floor(rand() * sentences.length);
  const typeText = sentences[sentenceIndex];
  const desc = `${name}\u662F\u53D1\u73B0\u4E8E\u7B2C ${gen} \u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\u3002${typeText}\u5B83\u7684\u5C5E\u6027\u662F ${types.map((t) => TYPE_MAP[t] || t).join("\u548C")}\u3002`;
  return {
    name,
    nameEn,
    types,
    stats,
    h,
    w,
    ab,
    desc,
    evo: [id]
  };
}
var EVOLUTION_FAMILIES = [
  // Pichu -> Pikachu -> Raichu
  [172, 25, 26],
  // Cleffa -> Clefairy -> Clefable
  [173, 35, 36],
  // Igglybuff -> Jigglypuff -> Wigglytuff
  [174, 39, 40],
  // Zubat -> Golbat -> Crobat
  [41, 42, 169],
  // Oddish -> Gloom -> Vileplume & Bellossom
  [43, 44, 45, 182],
  // Poliwag -> Poliwhirl -> Poliwrath & Politoed
  [60, 61, 62, 186],
  // Slowpoke -> Slowbro & Slowking
  [79, 80, 199],
  // Magnemite -> Magneton -> Magnezone
  [81, 82, 462],
  // Onix -> Steelix
  [95, 208],
  // Lickitung -> Lickilicky
  [108, 463],
  // Rhyhorn -> Rhydon -> Rhyperior
  [111, 112, 464],
  // Happiny -> Chansey -> Blissey
  [440, 113, 242],
  // Tangela -> Tangrowth
  [114, 465],
  // Horsea -> Seadra -> Kingdra
  [116, 117, 230],
  // Scyther -> Scizor & Kleavor
  [123, 212, 900],
  // Smoochum -> Jynx
  [238, 124],
  // Elekid -> Electabuzz -> Electivire
  [239, 125, 466],
  // Magby -> Magmar -> Magmortar
  [240, 126, 467],
  // Porygon -> Porygon2 -> Porygon-Z
  [137, 233, 474],
  // Togepi -> Togetic -> Togekiss
  [175, 176, 468],
  // Azurill -> Marill -> Azumarill
  [298, 183, 184],
  // Aipom -> Ambipom
  [190, 424],
  // Yanma -> Yanmega
  [193, 469],
  // Murkrow -> Honchkrow
  [198, 430],
  // Misdreavus -> Mismagius
  [200, 429],
  // Wynaut -> Wobbuffet
  [360, 202],
  // Gligar -> Gliscor
  [207, 472],
  // Sneasel -> Weavile
  [215, 461],
  // Swinub -> Piloswine -> Mamoswine
  [220, 221, 473],
  // Ralts -> Kirlia -> Gardevoir & Gallade
  [280, 281, 282, 475],
  // Nosepass -> Probopass
  [299, 476],
  // Budew -> Roselia -> Roserade
  [406, 315, 407],
  // Duskull -> Dusclops -> Dusknoir
  [355, 356, 477],
  // Snorunt -> Glalie & Froslass
  [361, 362, 478],
  // Munchlax -> Snorlax
  [446, 143],
  // Bonsly -> Sudowoodo
  [438, 185],
  // Mime Jr. -> Mr. Mime
  [439, 122],
  // Mantyke -> Mantine
  [458, 226]
];
var EVOLUTION_CHAIN_LOOKUP = {};
EVOLUTION_FAMILIES.forEach((family) => {
  family.forEach((id) => {
    EVOLUTION_CHAIN_LOOKUP[id] = family;
  });
});
var POKEMON_LIST = [];
RAW_POKEMON_DATA.forEach((p) => {
  let gen = 1;
  const id = p[0];
  if (id <= 151) gen = 1;
  else if (id <= 251) gen = 2;
  else if (id <= 386) gen = 3;
  else if (id <= 493) gen = 4;
  else if (id <= 649) gen = 5;
  else if (id <= 721) gen = 6;
  else if (id <= 809) gen = 7;
  else if (id <= 898) gen = 8;
  else gen = 9;
  const correctTypes = pokemon_types_default[String(id)];
  const types = correctTypes && correctTypes.length > 0 ? correctTypes : p[3];
  POKEMON_LIST.push({
    id: p[0],
    name: p[1],
    nameEn: p[2],
    types,
    stats: {
      hp: p[4][0],
      attack: p[4][1],
      defense: p[4][2],
      spAtk: p[4][3],
      spDef: p[4][4],
      speed: p[4][5]
    },
    height: p[5],
    weight: p[6],
    ability: p[7],
    description: p[8],
    evolutionChain: p[9],
    generation: gen
  });
});
for (let id = 1; id <= 1025; id++) {
  if (!POKEMON_LIST.some((p) => p.id === id)) {
    let gen = 1;
    if (id <= 151) gen = 1;
    else if (id <= 251) gen = 2;
    else if (id <= 386) gen = 3;
    else if (id <= 493) gen = 4;
    else if (id <= 649) gen = 5;
    else if (id <= 721) gen = 6;
    else if (id <= 809) gen = 7;
    else if (id <= 898) gen = 8;
    else gen = 9;
    let data = null;
    if (gen === 1) {
      data = GEN1_REMAINING_POKEMON_MAP[id];
    } else {
      data = OTHER_GENS_POKEMON_MAP[id];
    }
    if (data) {
      const correctTypes = pokemon_types_default[String(id)];
      const types = correctTypes && correctTypes.length > 0 ? correctTypes : data.types;
      POKEMON_LIST.push({
        id,
        name: data.name,
        nameEn: data.nameEn,
        types,
        stats: {
          hp: data.stats[0],
          attack: data.stats[1],
          defense: data.stats[2],
          spAtk: data.stats[3],
          spDef: data.stats[4],
          speed: data.stats[5]
        },
        height: data.h,
        weight: data.w,
        ability: data.ab,
        description: data.desc,
        evolutionChain: data.evo,
        generation: gen
      });
    } else {
      const proc = getProceduralPokemon(id, gen);
      POKEMON_LIST.push({
        id,
        name: proc.name,
        nameEn: proc.nameEn,
        types: proc.types,
        stats: {
          hp: proc.stats[0],
          attack: proc.stats[1],
          defense: proc.stats[2],
          spAtk: proc.stats[3],
          spDef: proc.stats[4],
          speed: proc.stats[5]
        },
        height: proc.h,
        weight: proc.w,
        ability: proc.ab,
        description: proc.desc,
        evolutionChain: proc.evo,
        generation: gen
      });
    }
  }
}
POKEMON_LIST.sort((a, b) => a.id - b.id);
POKEMON_LIST.forEach((p) => {
  const s = AUTO_STATS[p.id];
  if (s && s.length === 6) {
    p.stats = { hp: s[0], attack: s[1], defense: s[2], spAtk: s[3], spDef: s[4], speed: s[5] };
  }
  const ph = AUTO_PHYS[p.id];
  if (ph) {
    p.height = ph.h;
    p.weight = ph.w;
  }
});
POKEMON_LIST.forEach((p) => {
  const ab = POKEMON_ABILITIES[p.id];
  if (ab && ab.length) {
    p.abilities = ab;
    const first = ab.find((a) => !a.isHidden) || ab[0];
    if (first) p.ability = ABILITY_ZH[first.slug] || first.slug;
  }
});
POKEMON_LIST.forEach((p) => {
  if (MEGA_DATA_MAP[p.id]) {
    p.megaEvolutions = MEGA_DATA_MAP[p.id];
  }
  if (AUTO_EVOLUTION_CHAINS[p.id]) {
    p.evolutionChain = AUTO_EVOLUTION_CHAINS[p.id];
  } else if (EVOLUTION_CHAIN_LOOKUP[p.id]) {
    p.evolutionChain = EVOLUTION_CHAIN_LOOKUP[p.id];
  }
  if (POKEMON_FORMS[p.id]) {
    p.forms = POKEMON_FORMS[p.id];
  }
});
POKEMON_LIST.forEach((p) => {
  const d = (p.description || "").trim();
  const isTemplate = !d || d.includes("\u53D1\u73B0\u4E8E\u7B2C") && d.includes("\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6");
  const isEnglish = d.length > 0 && !/[一-鿿]/.test(d);
  if ((isTemplate || isEnglish) && AUTO_DESCRIPTIONS[p.id]) {
    p.description = AUTO_DESCRIPTIONS[p.id];
  }
});
POKEMON_LIST.forEach((p) => {
  if (CHINESE_NAME_OVERRIDES[p.id]) {
    p.name = CHINESE_NAME_OVERRIDES[p.id];
  }
});
POKEMON_LIST.forEach((p) => {
  if (OFFICIAL_ZH[p.id]) {
    p.name = OFFICIAL_ZH[p.id];
  }
});

// server.ts
import_dotenv.default.config();
var apiKey = process.env.GEMINI_API_KEY;
var ai = null;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
} else {
  console.warn("\u26A0\uFE0F GEMINI_API_KEY is not configured in environment variables.");
}
var geminiCoolDownUntil = 0;
function isGeminiAvailable() {
  if (!ai) return false;
  if (Date.now() < geminiCoolDownUntil) {
    return false;
  }
  return true;
}
function handleGeminiError(err) {
  const errMsg = err?.message || String(err);
  if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota") || errMsg.includes("Quota")) {
    console.warn("\u26A0\uFE0F Gemini API Quota exceeded. Cooling down for 60 seconds.");
    geminiCoolDownUntil = Date.now() + 60 * 1e3;
  } else if (errMsg.includes("503") || errMsg.includes("UNAVAILABLE") || errMsg.includes("high demand") || errMsg.includes("ECONNRESET") || errMsg.includes("fetch failed")) {
    console.warn("\u26A0\uFE0F Gemini API Service unavailable (503 / ECONNRESET / fetch failed). Cooling down for 30 seconds.");
    geminiCoolDownUntil = Date.now() + 30 * 1e3;
  }
}
async function generateContentWithRetry(params, maxRetries = 3) {
  if (!ai) {
    throw new Error("Gemini API is not configured.");
  }
  if (!isGeminiAvailable()) {
    throw new Error("Gemini API is currently cooling down due to rate limit or service unavailability.");
  }
  let delay = 1e3;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent(params);
      return response;
    } catch (err) {
      const errMsg = err?.message || String(err);
      console.warn(`[Gemini API] Attempt ${attempt}/${maxRetries} failed:`, errMsg);
      const isClientError = errMsg.includes("400") || errMsg.includes("INVALID_ARGUMENT") || errMsg.includes("API key not valid");
      if (isClientError && !errMsg.includes("quota") && !errMsg.includes("Quota")) {
        handleGeminiError(err);
        throw err;
      }
      if (attempt === maxRetries) {
        handleGeminiError(err);
        throw err;
      }
      console.log(`[Gemini API] Waiting ${delay}ms before retrying...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
}
var CACHE_FILE_PATH = import_path.default.join(process.cwd(), "card_translation_cache.json");
var translationCache = {};
try {
  if (import_fs.default.existsSync(CACHE_FILE_PATH)) {
    const data = import_fs.default.readFileSync(CACHE_FILE_PATH, "utf-8");
    translationCache = JSON.parse(data);
    console.log(`[Cache] Loaded ${Object.keys(translationCache).length} cached translations from disk.`);
  } else {
    import_fs.default.writeFileSync(CACHE_FILE_PATH, "{}", "utf-8");
  }
} catch (err) {
  console.error("Failed to load card translation cache:", err);
}
function saveTranslationCache() {
  try {
    import_fs.default.writeFile(CACHE_FILE_PATH, JSON.stringify(translationCache, null, 2), "utf-8", (err) => {
      if (err) {
        console.error("Failed to write card translation cache to disk:", err);
      }
    });
  } catch (err) {
    console.error("Failed to save translation cache:", err);
  }
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = Number(process.env.PORT) || 3e3;
  app.use(import_express.default.json());
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", hasGeminiKey: !!ai });
  });
  function getCardRegion(setCode) {
    const code = setCode.toUpperCase();
    if (code.startsWith("CS") || code.startsWith("MD") || code.startsWith("SC") || code.startsWith("CN")) {
      return "CS";
    }
    if (code.startsWith("F") || code.startsWith("AC") || code.startsWith("AS") || code.startsWith("T") || code.startsWith("SV-T") || code.startsWith("SV-F") || code.startsWith("TW") || code.startsWith("HK")) {
      return "TC";
    }
    if (code.startsWith("EN") || code.startsWith("PR") || code.startsWith("BS") || code.startsWith("SWSH") || code.startsWith("SCVI") || code.startsWith("XY-EN")) {
      return "EN";
    }
    return "JA";
  }
  function convertToTC(str) {
    if (!str) return "";
    const S2T_DICT = {
      "\u4F53": "\u9AD4",
      "\u4E2A": "\u500B",
      "\u5173": "\u95DC",
      "\u53F6": "\u8449",
      "\u9F99": "\u9F8D",
      "\u65E0": "\u7121",
      "\u95EA": "\u9583",
      "\u51FB": "\u64CA",
      "\u4F24": "\u50B7",
      "\u5BF9": "\u5C0D",
      "\u9009": "\u9078",
      "\u62E9": "\u64C7",
      "\u5F20": "\u5F35",
      "\u5361": "\u5361",
      "\u724C": "\u724C",
      "\u4ECE": "\u5F9E",
      "\u4E22": "\u4E1F",
      "\u5F03": "\u68C4",
      "\u533A": "\u5340",
      "\u653E": "\u653E",
      "\u56DE": "\u56DE",
      "\u7FA4": "\u7FA4",
      "\u53D1": "\u767C",
      "\u52A8": "\u52D5",
      "\u7279": "\u7279",
      "\u6218": "\u6230",
      "\u6597": "\u9B25",
      "\u573A": "\u5834",
      "\u5907": "\u5099",
      "\u53EA": "\u96BB",
      "\u5B9D": "\u5BF6",
      "\u68A6": "\u5922",
      "\u5C5E": "\u5C6C",
      "\u80FD": "\u80FD",
      "\u91CF": "\u91CF",
      "\u7535": "\u96FB",
      "\u98CE": "\u98A8",
      "\u94A2": "\u92FC",
      "\u98DE": "\u98DB",
      "\u884C": "\u884C",
      "\u866B": "\u87F2",
      "\u5E01": "\u5E63",
      "\u4E3A": "\u70BA",
      "\u590D": "\u5FA9",
      "\u6062": "\u6062",
      "\u6CBB": "\u6CBB",
      "\u6108": "\u7652",
      "\u72B6\u6001": "\u72C0\u614B",
      "\u5F02\u5E38": "\u7570\u5E38",
      "\u9EBB\u75F9": "\u9EBB\u75FA",
      "\u6C14": "\u6C23",
      "\u7EDD": "\u7D55",
      "\u4E24": "\u5169",
      "\u4E07": "\u842C",
      "\u4EBF": "\u5104",
      "\u53F7": "\u865F",
      "\u6570": "\u6578",
      "\u636E": "\u64DA",
      "\u53CC": "\u96D9",
      "\u6781": "\u6975",
      "\u8FDB": "\u9032",
      "\u5316": "\u5316",
      "\u5219": "\u5247",
      "\u6761": "\u689D",
      "\u6807": "\u6A19",
      "\u51C6": "\u6E96",
      "\u8D5B": "\u8CFD",
      "\u5F3A": "\u5F37",
      "\u8BA1": "\u8A08",
      "\u7B97": "\u7B97",
      "\u540E": "\u5F8C",
      "\u5F00": "\u958B",
      "\u7ED3": "\u7D50",
      "\u675F": "\u675F",
      "\u65F6": "\u6642",
      "\u95F4": "\u9593",
      "\u5C06": "\u5C07",
      "\u8FD9": "\u9019",
      "\u79CD": "\u7A2E",
      "\u7ED9": "\u7D66",
      "\u4E88": "\u4E88",
      "\u8BF4": "\u8AAA",
      "\u8C01": "\u8AB0",
      "\u8BDD": "\u8A71",
      "\u8BB0": "\u8A18",
      "\u8BBE": "\u8A2D",
      "\u8BD5": "\u8A66",
      "\u8BDA": "\u8AA0",
      "\u8BE5": "\u8A72",
      "\u8BE6": "\u8A73",
      "\u8BED": "\u8A9E",
      "\u8BEF": "\u8AA4",
      "\u8C03": "\u8ABF",
      "\u8C08": "\u8AC7",
      "\u8C0A": "\u8ABC",
      "\u8C0B": "\u8B00",
      "\u8C0D": "\u8ADC",
      "\u8C0E": "\u8B0A",
      "\u8C1C": "\u8B0E",
      "\u8C26": "\u8B19",
      "\u8C28": "\u8B39",
      "\u8C2C": "\u8B2C",
      "\u8C31": "\u8B5C",
      "\u8BC6": "\u8B58",
      "\u8C2D": "\u8B5A",
      "\u8D5E": "\u8D0A",
      "\u8D60": "\u8D08",
      "\u8D62": "\u8D0F",
      "\u8D1D": "\u8C9D",
      "\u8D1E": "\u8C9E",
      "\u8D1F": "\u8CA0",
      "\u8D21": "\u8CA2",
      "\u8D22": "\u8CA1",
      "\u8D23": "\u8CAC",
      "\u8D24": "\u8CE2",
      "\u8D26": "\u8CEC",
      "\u8D27": "\u8CA8",
      "\u8D28": "\u8CEA",
      "\u8D29": "\u8CA9",
      "\u8D2A": "\u8CAA",
      "\u8D2B": "\u8CA7",
      "\u8D2C": "\u8CB6",
      "\u8D2D": "\u8CFC",
      "\u8D2E": "\u8CAF",
      "\u8D2F": "\u8CAB",
      "\u8D34": "\u8CBC",
      "\u8D35": "\u8CB4",
      "\u8D37": "\u8CB8",
      "\u8D38": "\u8CBF",
      "\u8D39": "\u8CBB",
      "\u8D3A": "\u8CC0",
      "\u8D3C": "\u8CCA",
      "\u8D3E": "\u8CC8",
      "\u8D3F": "\u8CC4",
      "\u8D41": "\u8CC3",
      "\u7EDC": "\u8CC2",
      "\u8D43": "\u8D13",
      "\u8D44": "\u8CC7",
      "\u8D45": "\u8CC5",
      "\u8D48": "\u8CD1",
      "\u8D49": "\u8CDA",
      "\u8D4A": "\u8CD2",
      "\u8D4B": "\u8CE6",
      "\u8D4C": "\u8CED",
      "\u8D4E": "\u8D16",
      "\u8D4F": "\u8CDE",
      "\u8D50": "\u8CDC",
      "\u8D54": "\u8CE0",
      "\u8D56": "\u8CF4",
      "\u8D58": "\u8D05",
      "\u8D5A": "\u8CFA",
      "\u8D5C": "\u8CFE",
      "\u8D5D": "\u8D17",
      "\u8D61": "\u8D0D",
      "\u8F66": "\u8ECA",
      "\u8F68": "\u8ECC",
      "\u8F69": "\u8ED2",
      "\u8F6C": "\u8F49",
      "\u8F6E": "\u8F2A",
      "\u8F6F": "\u8EDF",
      "\u8F70": "\u8F5F",
      "\u8F74": "\u8EF8",
      "\u8F7B": "\u8F15",
      "\u8F7D": "\u8F09",
      "\u8F7F": "\u8F4E",
      "\u8F83": "\u8F03",
      "\u8F85": "\u8F14",
      "\u8F86": "\u8F1B",
      "\u8F88": "\u8F29",
      "\u8F89": "\u8F1D",
      "\u8F90": "\u8F3B",
      "\u8F91": "\u8F2F",
      "\u8F93": "\u8F38",
      "\u8F96": "\u8F44",
      "\u8F97": "\u8F3E",
      "\u8F95": "\u8F45",
      "\u8FB9": "\u908A",
      "\u8FC7": "\u904E",
      "\u8FBE": "\u9054",
      "\u8FC8": "\u9081",
      "\u8FD0": "\u904B",
      "\u8FD8": "\u9084",
      "\u8FDD": "\u9055",
      "\u8FDE": "\u9023",
      "\u8FDF": "\u9072",
      "\u8FF9": "\u8DE1",
      "\u9002": "\u9069",
      "\u900A": "\u905C",
      "\u9012": "\u905E",
      "\u903B": "\u908F",
      "\u9057": "\u907A",
      "\u9065": "\u9059",
      "\u9093": "\u9127",
      "\u90D1": "\u912D",
      "\u90F8": "\u9132",
      "\u90E6": "\u9148",
      "\u909D": "\u913A",
      "\u91D1": "\u91D1",
      "\u9488": "\u91DD",
      "\u9489": "\u91D8",
      "\u9493": "\u91E3",
      "\u9497": "\u91F5",
      "\u949F": "\u9418",
      "\u94C1": "\u9435",
      "\u6263": "\u6263",
      "\u94A5": "\u9470",
      "\u94BB": "\u947D",
      "\u94C3": "\u9234",
      "\u94DC": "\u9285",
      "\u94F6": "\u9280",
      "\u94EC": "\u927B",
      "\u94DD": "\u92C1",
      "\u950B": "\u92D2",
      "\u94FA": "\u92EA",
      "\u9501": "\u9396",
      "\u94FE": "\u93C8",
      "\u9523": "\u947C",
      "\u9504": "\u92E4",
      "\u9505": "\u934B",
      "\u952F": "\u92F8",
      "\u9500": "\u92B7",
      "\u9508": "\u93FD",
      "\u951A": "\u9328",
      "\u9525": "\u9310",
      "\u94F2": "\u93DF",
      "\u9576": "\u9472",
      "\u95E8": "\u9580",
      "\u95ED": "\u9589",
      "\u95EF": "\u95D6",
      "\u95EE": "\u554F",
      "\u95F0": "\u958F",
      "\u95F2": "\u9592",
      "\u95F5": "\u9594",
      "\u95F7": "\u60B6",
      "\u95F8": "\u9598",
      "\u95F9": "\u9B27",
      "\u95FA": "\u95A8",
      "\u95FB": "\u805E",
      "\u9605": "\u95B1",
      "\u9610": "\u95E1",
      "\u960E": "\u95BB",
      "\u9614": "\u95CA",
      "\u98D3": "\u98B6",
      "\u98D8": "\u98C4",
      "\u98D9": "\u98C6",
      "\u9E1F": "\u9CE5",
      "\u9E21": "\u96DE",
      "\u9E2D": "\u9D28",
      "\u9E45": "\u9D5D",
      "\u96BE": "\u96E3",
      "\u6811": "\u6A39",
      "\u82B1": "\u82B1",
      "\u8389": "\u8389",
      "\u514B": "\u514B",
      "\u96F7": "\u96F7",
      "\u54CD": "\u97FF",
      "\u85CF": "\u85CF",
      "\u739B": "\u746A",
      "\u51B0": "\u51B0",
      "\u971C": "\u971C",
      "\u96EA": "\u96EA",
      "\u96FE": "\u9727",
      "\u9732": "\u9732",
      "\u51E4": "\u9CF3",
      "\u5723": "\u8056",
      "\u6D01": "\u6F54",
      "\u6076": "\u60E1",
      "\u4E49": "\u7FA9",
      "\u62A4": "\u8B77",
      "\u574F": "\u58DE",
      "\u521B": "\u5275",
      "\u9020": "\u9020",
      "\u6BC1": "\u6BC0",
      "\u706D": "\u6EC5",
      "\u91CD": "\u91CD",
      "\u751F": "\u751F",
      "\u4E3D": "\u9E97",
      "\u4E9A": "\u4E9E",
      "\u62C9": "\u62C9",
      "\u56FA": "\u56FA",
      "\u76D6": "\u84CB",
      "\u6D1B": "\u6D1B",
      "\u5947": "\u5947",
      "\u5B99": "\u5B99",
      "\u65AF": "\u65AF",
      "\u54F2": "\u54F2",
      "\u5C14": "\u723E",
      "\u5948": "\u5948",
      "\u8428": "\u85A9",
      "\u7F57": "\u7F85",
      "\u5179": "\u8332",
      "\u96E8": "\u96E8",
      "\u5149": "\u5149",
      "\u5F71": "\u5F71",
      "\u6697": "\u6697",
      "\u591C": "\u591C",
      "\u65E5": "\u65E5",
      "\u661F": "\u661F",
      "\u6708": "\u6708",
      "\u6D77": "\u6D77",
      "\u6D0B": "\u6D0B",
      "\u6E56": "\u6E56",
      "\u6C34": "\u6C34",
      "\u706B": "\u706B",
      "\u571F": "\u571F",
      "\u77F3": "\u77F3",
      "\u66B4": "\u66B4",
      "\u707E": "\u707D",
      "\u7978": "\u798D",
      "\u798F": "\u798F",
      "\u5BFF": "\u58FD",
      "\u82E6": "\u82E6",
      "\u75DB": "\u75DB",
      "\u75C5": "\u75C5",
      "\u7FA4\u4F17": "\u7FA4\u773E",
      "\u4EBA": "\u4EBA",
      "\u7269": "\u7269",
      "\u4E8B": "\u4E8B",
      "\u4EF6": "\u4EF6",
      "\u60C5": "\u60C5",
      "\u7406": "\u7406",
      "\u89C4": "\u898F",
      "\u5F8B": "\u5F8B",
      "\u5EA6": "\u5EA6",
      "\u5668": "\u5668",
      "\u5177": "\u5177",
      "\u79EF": "\u7A4D",
      "\u9AD8": "\u9AD8",
      "\u6DF1": "\u6DF1",
      "\u5BBD": "\u5BEC",
      "\u5E7F": "\u5EE3",
      "\u957F": "\u9577",
      "\u5927": "\u5927",
      "\u5C0F": "\u5C0F",
      "\u591A": "\u591A",
      "\u5C11": "\u5C11",
      "\u5355": "\u55AE",
      "\u5DEE": "\u5DEE",
      "\u5F02": "\u7570",
      "\u540C": "\u540C",
      "\u7C7B": "\u985E",
      "\u578B": "\u578B",
      "\u9635": "\u9663",
      "\u8425": "\u71DF",
      "\u6740": "\u6BBA",
      "\u56FE": "\u5716",
      "\u9274": "\u9451",
      "\u8BA4": "\u8A8D",
      "\u8BA9": "\u8B93",
      "\u8BF7": "\u8ACB",
      "\u8BF8": "\u8AF8",
      "\u8BFA": "\u8AFE",
      "\u8BFB": "\u8B80",
      "\u53D8": "\u8B8A",
      "\u6765": "\u4F86",
      "\u5934": "\u982D",
      "\u867D": "\u96D6",
      "\u654C": "\u6575",
      "\u7EC8": "\u7D42",
      "\u65AD": "\u65B7",
      "\u7EED": "\u7E8C",
      "\u5904": "\u8655",
      "\u7EBF": "\u7DDA",
      "\u7EC3": "\u7DF4",
      "\u7EA2": "\u7D05",
      "\u7EFF": "\u7DA0",
      "\u84DD": "\u85CD",
      "\u9EC4": "\u9EC3",
      "\u7EA7": "\u7D1A",
      "\u7EAA": "\u7D00",
      "\u7EA6": "\u7D04",
      "\u7EC6": "\u7D30",
      "\u7ECD": "\u7D39",
      "\u7ECF": "\u7D93",
      "\u7ED8": "\u7E6A",
      "\u7EDF": "\u7D71",
      "\u7EE9": "\u7E3E",
      "\u7EEA": "\u7DD2",
      "\u7EF4": "\u7DAD",
      "\u7F5A": "\u7F70",
      "\u7F62": "\u7F77",
      "\u8005": "\u8005",
      "\u8054": "\u806F",
      "\u806A": "\u8070",
      "\u58F0": "\u8072",
      "\u4E34": "\u81E8",
      "\u65E7": "\u820A",
      "\u836F": "\u85E5",
      "\u82CF": "\u8607",
      "\u82F9\u679C": "\u860B\u679C",
      "\u82F9": "\u860B",
      "\u843D": "\u843D",
      "\u845B": "\u845B",
      "\u865A": "\u865B",
      "\u8747": "\u8805",
      "\u8681": "\u87FB",
      "\u8695": "\u8836",
      "\u86EE": "\u883B",
      "\u89E6": "\u89F8",
      "\u8BBF": "\u8A2A",
      "\u8BB8": "\u8A31",
      "\u8BC9": "\u8A34",
      "\u8BCA": "\u8A3A",
      "\u8BC4": "\u8A55",
      "\u8BCD": "\u8A5E",
      "\u8BD1": "\u8B6F",
      "\u8BD7": "\u8A69",
      "\u8BDE": "\u8A95",
      "\u8BE2": "\u8A62",
      "\u8BF5": "\u8AA6",
      "\u8BFE": "\u8AB2",
      "\u8C05": "\u8AD2",
      "\u8FA8": "\u8FA8",
      "\u8FA9": "\u8FAF",
      "\u8D76": "\u8D95",
      "\u8D75": "\u8D99",
      "\u8D8B": "\u8DA8",
      "\u8DC3": "\u8E8D",
      "\u8DF5": "\u8E10",
      "\u8EAF": "\u8EC0",
      "\u529E": "\u8FA6",
      "\u8F9E": "\u8FAD",
      "\u519C": "\u8FB2",
      "\u8FDC": "\u9060",
      "\u9063": "\u9063",
      "\u8FF0": "\u8FF0",
      "\u8FE6": "\u8FE6",
      "\u900F": "\u900F",
      "\u9010": "\u9010",
      "\u9014": "\u9014",
      "\u901A": "\u901A",
      "\u901B": "\u901B",
      "\u901D": "\u901D",
      "\u901E": "\u901E",
      "\u901F": "\u901F",
      "\u9022": "\u9022",
      "\u902E": "\u902E",
      "\u902F": "\u902F",
      "\u9031": "\u9031",
      "\u517D": "\u7378",
      "\u533B": "\u91AB",
      "\u9171": "\u91AC",
      "\u91CA": "\u91CB",
      "\u91DC": "\u91DC",
      "\u9490": "\u91E4",
      "\u9492": "\u91E9",
      "\u94A0": "\u9209",
      "\u949D": "\u920D",
      "\u94A1": "\u92C7",
      "\u94A3": "\u9211",
      "\u94A4": "\u9210",
      "\u94A6": "\u6B3D",
      "\u94A7": "\u921E",
      "\u94A8": "\u93A2",
      "\u94A9": "\u9264",
      "\u94AA": "\u9227",
      "\u94AB": "\u9201",
      "\u94AC": "\u7DE8",
      "\u94AD": "\u9204",
      "\u94AE": "\u9215",
      "\u94AF": "\u9200",
      "\u94B0": "\u923A",
      "\u94B1": "\u9322",
      "\u94B2": "\u9266",
      "\u94B3": "\u9257",
      "\u94B4": "\u9237",
      "\u94B5": "\u9262",
      "\u94B6": "\u9233",
      "\u94B7": "\u9255",
      "\u94B9": "\u9238",
      "\u94BA": "\u925E",
      "\u94BC": "\u926C",
      "\u94BD": "\u926D",
      "\u94BE": "\u9240",
      "\u94BF": "\u923F",
      "\u94C0": "\u923E",
      "\u94C2": "\u9251",
      "\u94C5": "\u925B",
      "\u94C6": "\u925A",
      "\u94D3": "",
      "\u9521": "\u932B",
      "\u9556": "\u93E2",
      "\u955C": "\u93E1",
      "\u9519": "\u932F",
      "\u9551": "\u938A",
      "\u956D": "\u9433",
      "\u9570": "\u942E",
      "\u9550": "\u93AC",
      "\u963B": "\u963B",
      "\u9646": "\u9678",
      "\u9647": "\u96B4",
      "\u9648": "\u9673",
      "\u9650": "\u9650",
      "\u9655": "\u965D",
      "\u9668": "\u9695",
      "\u9669": "\u96AA",
      "\u968F": "\u96A8",
      "\u9690": "\u96B1",
      "\u96B6": "\u96B8",
      "\u96C9": "\u96C9",
      "\u96C7": "\u96C7",
      "\u96C6": "\u96C6",
      "\u96D5": "\u96D5",
      "\u96CF": "\u96DB",
      "\u6742": "\u96DC",
      "\u79BB": "\u96E2",
      "\u9738": "\u9738",
      "\u9753": "\u975A",
      "\u9759": "\u975C",
      "\u97E9": "\u97D3",
      "\u97E7": "\u97CC",
      "\u9876": "\u9802",
      "\u9877": "\u9803",
      "\u9879": "\u9805",
      "\u987A": "\u9806",
      "\u987B": "\u9808",
      "\u987F": "\u9813",
      "\u9881": "\u9812",
      "\u9884": "\u9810",
      "\u9888": "\u9838",
      "\u988A": "\u9830",
      "\u989C": "\u984F",
      "\u989D": "\u984D",
      "\u989A": "\u984E",
      "\u98A0": "\u985B",
      "\u98A4": "\u986B",
      "\u663E": "\u986F",
      "\u9A73": "\u99C1",
      "\u9A74": "\u9A62",
      "\u9A76": "\u99DB",
      "\u9A77": "\u99DF",
      "\u9A79": "\u99D2",
      "\u9A7B": "\u99D0",
      "\u9A7C": "\u99DD",
      "\u9A7F": "\u9A5B",
      "\u9A84": "\u9A55",
      "\u9A8C": "\u9A57",
      "\u9A8F": "\u99FF",
      "\u9A91": "\u9A0E",
      "\u9A97": "\u9A19",
      "\u9A9A": "\u9A37",
      "\u9AA1": "\u9A3E",
      "\u9AA4": "\u9A5F",
      "\u9AB8": "\u9AB8",
      "\u9ACC": "\u9AD5",
      "\u9B42": "\u9B42",
      "\u9B45": "\u9B45",
      "\u9B4F": "\u9B4F",
      "\u9C7F": "\u9B77",
      "\u9C81": "\u9B6F",
      "\u9C8D": "\u9B91",
      "\u9C82": "\u9B74",
      "\u9C86": "\u9B83",
      "\u9CB1": "\u9BE1",
      "\u9CAB": "\u9BFD",
      "\u9CC4": "\u9C77",
      "\u9CB8": "\u9BE8",
      "\u9E23": "\u9CF4",
      "\u9E29": "\u9D06",
      "\u9E26": "\u9D09",
      "\u9E25": "\u9DD7",
      "\u9E2F": "\u9D26",
      "\u9E33": "\u9D1B",
      "\u9E35": "\u9D15",
      "\u9E3D": "\u9D3F",
      "\u9E3E": "\u9E1E",
      "\u9E3F": "\u9D3B",
      "\u9E42": "\u9E1D",
      "\u9E66": "\u9E1A",
      "\u9E6B": "\u9DF2",
      "\u96DA": "\u96DA",
      "\u9EA6": "\u9EA5",
      "\u9EBB": "\u9EBB",
      "\u9EC9": "\u9ECC",
      "\u9EE9": "\u9EF7",
      "\u70B9": "\u9EDE",
      "\u515A": "\u9EE8",
      "\u9EE1": "\u9EF6",
      "\u9F0B": "\u9EFF",
      "\u9F0D": "\u9F09",
      "\u9F88": "\u9F66",
      "\u9F9A": "\u9F94"
    };
    return str.split("").map((char) => S2T_DICT[char] || char).join("");
  }
  function translateTextToTCLocally(text) {
    if (!text) return "";
    let res = text;
    const terms = [
      [/对战主场/g, "\u6230\u9B25\u5834"],
      [/备战区/g, "\u5099\u6230\u5340"],
      [/丢弃/g, "\u4E1F\u68C4"],
      [/弃牌区/g, "\u68C4\u724C\u5340"],
      [/牌组/g, "\u724C\u7D44"],
      [/手牌/g, "\u624B\u724C"],
      [/奖赏卡/g, "\u734E\u8CDE\u5361"],
      [/伤害/g, "\u50B7\u5BB3"],
      [/特性/g, "\u7279\u6027"],
      [/进化/g, "\u9032\u5316"],
      [/基础/g, "\u57FA\u790E"],
      [/1阶进化/g, "1\u968E\u9032\u5316"],
      [/2阶进化/g, "2\u968E\u9032\u5316"],
      [/训练家/g, "\u8A13\u7DF4\u5BB6"],
      [/物品/g, "\u7269\u54C1"],
      [/支援者/g, "\u652F\u63F4\u8005"],
      [/竞技场/g, "\u7AF6\u6280\u5834"],
      [/能量/g, "\u80FD\u91CF"],
      [/掷硬币/g, "\u64F2\u786C\u5E63"],
      [/正面/g, "\u6B63\u9762"],
      [/反面/g, "\u53CD\u9762"],
      [/对手/g, "\u5C0D\u624B"],
      [/宝可梦/g, "\u5BF6\u53EF\u5922"]
    ];
    for (const [regex, replacement] of terms) {
      res = res.replace(regex, replacement);
    }
    return convertToTC(res);
  }
  function translateTextToJALocally(text) {
    if (!text) return "";
    let res = text;
    const terms = [
      [/对战主场/g, "\u30D0\u30C8\u30EB\u5834"],
      [/备战区/g, "\u30D9\u30F3\u30C1"],
      [/弃牌区/g, "\u30C8\u30E9\u30C3\u30B7\u30E5"],
      [/丢弃/g, "\u30C8\u30E9\u30C3\u30B7\u30E5\u3059\u308B"],
      [/手牌/g, "\u624B\u672D"],
      [/牌组/g, "\u5C71\u672D"],
      [/奖赏卡/g, "\u30B5\u30A4\u30C9"],
      [/伤害/g, "\u30C0\u30E1\u30FC\u30B8"],
      [/能量/g, "\u30A8\u30CD\u30EB\u30AE\u30FC"],
      [/特性/g, "\u7279\u6027"],
      [/掷硬币/g, "\u30B3\u30A4\u30F3\u30C8\u30B9"],
      [/正面/g, "\u30AA\u30E2\u30C6"],
      [/反面/g, "\u30A6\u30E9"],
      [/对手/g, "\u76F8\u624B"],
      [/宝可梦/g, "\u30DD\u30B1\u30E2\u30F3"],
      [/物品/g, "\u30B0\u30C3\u30BA"],
      [/支援者/g, "\u30B5\u30DD\u30FC\u30C8"],
      [/竞技场/g, "\u30B9\u30BF\u30B8\u30A2\u30E0"],
      [/弱点/g, "\u5F31\u70B9"],
      [/抵抗力/g, "\u62B5\u6297\u529B"],
      [/撤退/g, "\u306B\u3052\u308B"],
      [/基础/g, "\u305F\u306D"],
      [/1阶进化/g, "1\u9032\u5316"],
      [/2阶进化/g, "2\u9032\u5316"],
      [/进化/g, "\u9032\u5316"],
      [/回合/g, "\u756A"],
      [/你的番/g, "\u81EA\u5206\u306E\u756A"],
      [/对手的番/g, "\u76F8\u624B\u306E\u756A"],
      [/增加/g, "\u8FFD\u52A0"],
      [/使用/g, "\u4F7F\u3046"],
      [/选择/g, "\u9078\u3076"],
      [/受到/g, "\u53D7\u3051\u308B"],
      [/气绝/g, "\u304D\u305C\u3064"],
      [/张/g, "\u679A"],
      [/个/g, "\u500B"],
      [/直到下一次/g, "\u6B21\u306E"],
      [/结束/g, "\u7D42\u4E86"],
      [/效果/g, "\u52B9\u679C"],
      [/招式/g, "\u30EF\u30B6"],
      [/回复/g, "\u56DE\u5FA9"],
      [/生命值/g, "HP"]
    ];
    for (const [regex, replacement] of terms) {
      res = res.replace(regex, replacement);
    }
    return res;
  }
  function translateCardNameLocally(name, targetRegion) {
    if (!name) return "";
    const sortedPokeList = [...POKEMON_LIST].sort((a, b) => b.name.length - a.name.length);
    const basePoke = sortedPokeList.find((p) => name.includes(p.name));
    if (basePoke) {
      try {
        let targetBaseName = "";
        if (targetRegion === "TC") {
          targetBaseName = import_pokemon2.default.getName(basePoke.id, "zh-Hant");
        } else {
          targetBaseName = import_pokemon2.default.getName(basePoke.id, "ja");
        }
        if (targetBaseName) {
          let restOfName = name.replace(basePoke.name, "");
          if (targetRegion === "TC") {
            restOfName = convertToTC(restOfName);
          } else {
            restOfName = restOfName.replace(/的/g, "\u306E").replace(/超级/g, "\u30E1\u30AC").replace(/巨大/g, "\u30AD\u30E7\u30C0\u30A4");
          }
          return `${targetBaseName}${restOfName}`;
        }
      } catch (e) {
        console.warn(`Local name translation failed for ${name}:`, e);
      }
    }
    return targetRegion === "TC" ? convertToTC(name) : name;
  }
  async function translateCardDetail(cardDetail, region) {
    if (!cardDetail) return cardDetail;
    const targetRegion = region.toUpperCase();
    if (targetRegion === "CS") {
      return cardDetail;
    }
    if (targetRegion === "TC" && isGeminiAvailable()) {
      try {
        const prompt = `You are a professional Pok\xE9mon TCG localization expert. Translate this Pok\xE9mon card data from Simplified Chinese into authentic, official Traditional Chinese (Taiwan/Hong Kong official PTCG terminology).
Maintain official Traditional Chinese terminology:
- "\u5BF9\u6218\u4E3B\u573A" -> "\u6230\u9B25\u5834"
- "\u5907\u6218\u533A" -> "\u5099\u6230\u5340"
- "\u4E22\u5F03" -> "\u4E1F\u68C4"
- "\u5F03\u724C\u533A" -> "\u68C4\u724C\u5340"
- "\u724C\u7EC4" -> "\u724C\u7D44"
- "\u624B\u724C" -> "\u624B\u724C"
- "\u5956\u8D4F\u5361" -> "\u734E\u8CDE\u5361"
- "\u4F24\u5BB3" -> "\u50B7\u5BB3"
- "\u7279\u6027" -> "\u7279\u6027"
- "\u8FDB\u5316" -> "\u9032\u5316"
- "\u57FA\u7840" -> "\u57FA\u790E"
- "1\u9636\u8FDB\u5316" -> "1\u968E\u9032\u5316"
- "2\u9636\u8FDB\u5316" -> "2\u968E\u9032\u5316"
- "\u8BAD\u7EC3\u5BB6" -> "\u8A13\u7DF4\u5BB6"
- "\u7269\u54C1" -> "\u7269\u54C1"
- "\u652F\u63F4\u8005" -> "\u652F\u63F4\u8005"
- "\u7ADE\u6280\u573A" -> "\u7AF6\u6280\u5834"
- "\u80FD\u91CF" -> "\u80FD\u91CF"
- "\u63B7\u786C\u5E01" -> "\u64F2\u786C\u5E63"
- "\u6B63\u9762" -> "\u6B63\u9762"
- "\u53CD\u9762" -> "\u53CD\u9762"
- "\u5BF9\u624B" -> "\u5C0D\u624B"
- "\u5B9D\u53EF\u68A6" -> "\u5BF6\u53EF\u5922"

JSON Data to translate:
{
  "name": "${cardDetail.name}",
  "description": "${cardDetail.description || ""}",
  "attacks": ${JSON.stringify(cardDetail.pokemonAttr?.attack?.map((a) => ({ name: a.name, text: a.text || "" })) || [])}
}

Return ONLY a raw JSON object matching this structure (no markdown blocks, no other text):
{
  "name": "Official Traditional Chinese Name",
  "description": "Official Traditional Chinese rules/lore text",
  "attacks": [
    { "name": "Official Traditional Chinese Attack Name", "text": "Official Traditional Chinese Attack Text" }
  ]
}`;
        const response = await generateContentWithRetry({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });
        if (response.text) {
          let text = response.text.trim();
          if (text.startsWith("```")) {
            text = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
          }
          const parsed = JSON.parse(text);
          const copy = JSON.parse(JSON.stringify(cardDetail));
          copy.name = parsed.name || copy.name;
          copy.description = parsed.description || copy.description;
          if (copy.pokemonAttr && copy.pokemonAttr.attack && parsed.attacks) {
            copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att, idx) => {
              const transAtt = parsed.attacks[idx];
              return {
                ...att,
                name: transAtt?.name || att.name,
                text: transAtt?.text || att.text
              };
            });
          }
          return copy;
        }
      } catch (err) {
        console.warn("Failed to translate card detail to Traditional Chinese via Gemini, falling back to local database:", err);
        handleGeminiError(err);
      }
    }
    if (targetRegion === "JA" && isGeminiAvailable()) {
      try {
        const prompt = `You are a professional Pok\xE9mon TCG localization expert. Translate this Pok\xE9mon card data from Simplified Chinese into authentic, official Japanese. 
Maintain official terminology (e.g. "\u4F24\u5BB3" -> "\u30C0\u30E1\u30FC\u30B8", "\u5907\u6218\u533A" -> "\u30D9\u30F3\u30C1", "\u5BF9\u6218\u4E3B\u573A" -> "\u30D0\u30C8\u30EB\u5834", "\u4E22\u5F03" -> "\u30C8\u30E9\u30C3\u30B7\u30E5", "\u786C\u5E01" -> "\u30B3\u30A4\u30F3\u30C8\u30B9", "\u56DE\u5408" -> "\u756A", "\u5BF9\u624B" -> "\u76F8\u624B", "\u724C\u7EC4" -> "\u5C71\u672D").

JSON Data to translate:
{
  "name": "${cardDetail.name}",
  "description": "${cardDetail.description || ""}",
  "attacks": ${JSON.stringify(cardDetail.pokemonAttr?.attack?.map((a) => ({ name: a.name, text: a.text || "" })) || [])}
}

Return ONLY a raw JSON object matching this structure (no markdown blocks, no other text):
{
  "name": "Official Japanese Name",
  "description": "Official Japanese rules/lore text",
  "attacks": [
    { "name": "Official Japanese Attack Name", "text": "Official Japanese Attack Text" }
  ]
}`;
        const response = await generateContentWithRetry({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });
        if (response.text) {
          let text = response.text.trim();
          if (text.startsWith("```")) {
            text = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
          }
          const parsed = JSON.parse(text);
          const copy = JSON.parse(JSON.stringify(cardDetail));
          copy.name = parsed.name || copy.name;
          copy.description = parsed.description || copy.description;
          if (copy.pokemonAttr && copy.pokemonAttr.attack && parsed.attacks) {
            copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att, idx) => {
              const transAtt = parsed.attacks[idx];
              return {
                ...att,
                name: transAtt?.name || att.name,
                text: transAtt?.text || att.text
              };
            });
          }
          return copy;
        }
      } catch (err) {
        console.warn("Failed to translate card detail to Japanese via Gemini, falling back to local database:", err);
        handleGeminiError(err);
      }
    }
    if (targetRegion === "TC") {
      const copy = JSON.parse(JSON.stringify(cardDetail));
      copy.name = translateCardNameLocally(copy.name, "TC");
      if (copy.description) copy.description = translateTextToTCLocally(copy.description);
      if (copy.artist) copy.artist = translateTextToTCLocally(copy.artist);
      if (copy.pokemonAttr) {
        if (copy.pokemonAttr.stage) copy.pokemonAttr.stage = translateTextToTCLocally(copy.pokemonAttr.stage);
        if (copy.pokemonAttr.attack) {
          copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att) => ({
            ...att,
            name: translateTextToTCLocally(att.name),
            text: att.text ? translateTextToTCLocally(att.text) : ""
          }));
        }
      }
      return copy;
    }
    if (targetRegion === "JA") {
      const copy = JSON.parse(JSON.stringify(cardDetail));
      copy.name = translateCardNameLocally(copy.name, "JA");
      if (copy.description) copy.description = translateTextToJALocally(copy.description);
      if (copy.artist) copy.artist = translateTextToJALocally(copy.artist);
      if (copy.pokemonAttr) {
        if (copy.pokemonAttr.stage) copy.pokemonAttr.stage = translateTextToJALocally(copy.pokemonAttr.stage);
        if (copy.pokemonAttr.attack) {
          copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att) => ({
            ...att,
            name: translateTextToJALocally(att.name),
            text: att.text ? translateTextToJALocally(att.text) : ""
          }));
        }
      }
      return copy;
    }
    return cardDetail;
  }
  const resolveLocalNames = (idVal) => {
    const p = POKEMON_LIST.find((x) => x.id === idVal);
    if (!p) return null;
    return { zh: p.name, en: p.nameEn };
  };
  app.get("/api/ptcg/search", async (req, res) => {
    const { name, id, region = "CS" } = req.query;
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Missing name parameter" });
    }
    const idVal = parseInt(id || "0", 10);
    const targetRegion = (region || "CS").toUpperCase();
    let translatedName = name;
    let englishName = "";
    if (idVal >= 1 && idVal <= 1025) {
      try {
        const loc = resolveLocalNames(idVal);
        englishName = loc?.en || import_pokemon2.default.getName(idVal, "en");
        if (targetRegion === "TC") {
          translatedName = import_pokemon2.default.getName(idVal, "zh-Hant");
        } else if (targetRegion === "JA") {
          translatedName = import_pokemon2.default.getName(idVal, "ja");
        } else if (targetRegion === "EN") {
          translatedName = englishName;
        } else {
          translatedName = import_pokemon2.default.getName(idVal, "zh-Hans");
        }
      } catch (e) {
        console.warn(`Translation failed for ID ${idVal}:`, e);
      }
    }
    if (targetRegion === "EN" && englishName) {
      try {
        const queryTerm = englishName;
        const pTcgUrl = `https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(queryTerm)}"&pageSize=60`;
        const pTcgRes = await fetch(pTcgUrl);
        if (pTcgRes.ok) {
          const pTcgJson = await pTcgRes.json();
          if (pTcgJson.data && pTcgJson.data.length > 0) {
            const list = pTcgJson.data.map((card) => ({
              setCode: card.set.id,
              cardIndex: card.number,
              cardName: card.name,
              rarity: card.rarity || "Common",
              artist: card.artist || "Unknown",
              imageUrl: card.images?.small || card.images?.large,
              isEnglish: true,
              region: "EN"
            }));
            return res.json({
              code: 200,
              msg: "success",
              data: { list }
            });
          }
        }
      } catch (e) {
        console.error("Failed to search from pokemontcg.io, falling back to tcg.mik.moe:", e);
      }
    }
    let simplifiedSearchName = name;
    if (idVal >= 1 && idVal <= 1025) {
      const loc = resolveLocalNames(idVal);
      if (loc?.zh) {
        simplifiedSearchName = loc.zh;
      } else {
        try {
          simplifiedSearchName = import_pokemon2.default.getName(idVal, "zh-Hans");
        } catch (e) {
          const p = POKEMON_LIST.find((x) => x.id === idVal);
          if (p) simplifiedSearchName = p.name;
        }
      }
    }
    let searchTerms = [simplifiedSearchName];
    if (idVal >= 1 && idVal <= 1025) {
      try {
        const pkgName = import_pokemon2.default.getName(idVal, "zh-Hans");
        if (pkgName && !searchTerms.includes(pkgName)) searchTerms.push(pkgName);
      } catch (e) {
      }
    }
    const normName = simplifiedSearchName.replace(/^超級/, "\u8D85\u7EA7");
    if (normName.startsWith("\u8D85\u7EA7")) {
      const baseName = normName.replace(/^超级/, "");
      searchTerms = [
        `M${baseName}`,
        baseName,
        ...searchTerms
      ];
    }
    searchTerms = [...new Set(searchTerms)];
    const CARD_SEARCH_ALIASES = {
      233: ["\u591A\u8FB9\u517D2", "\u591A\u8FB9\u517D2\u578B"]
    };
    if (idVal >= 1 && idVal <= 1025 && CARD_SEARCH_ALIASES[idVal]) {
      for (const alias of CARD_SEARCH_ALIASES[idVal]) {
        if (!searchTerms.includes(alias)) searchTerms.push(alias);
      }
    }
    try {
      let combinedList = [];
      const seenCards = /* @__PURE__ */ new Set();
      for (const term of searchTerms) {
        const response = await fetch("https://tcg.mik.moe/api/v3/card/card-basic-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            searchText: term,
            exact: false,
            unique: true,
            page: 1,
            pageSize: 100
          })
        });
        if (response.ok) {
          const json = await response.json();
          if (json.code === 200 && json.data?.list?.length > 0) {
            for (const card of json.data.list) {
              const cardId = `${card.setCode}-${card.cardIndex}`;
              if (!seenCards.has(cardId)) {
                seenCards.add(cardId);
                combinedList.push({
                  ...card,
                  region: getCardRegion(card.setCode)
                });
              }
            }
          }
        }
      }
      let filteredList = combinedList;
      if (idVal >= 1 && idVal <= 1025) {
        filteredList = combinedList.filter((card) => {
          return card.cardName && searchTerms.some((t) => card.cardName.includes(t));
        });
      }
      filteredList = filteredList.map((card) => {
        const copy = { ...card };
        if (targetRegion === "TC") {
          copy.cardName = convertToTC(copy.cardName);
        } else if (targetRegion === "JA" && idVal >= 1 && idVal <= 1025) {
          try {
            const jpName = import_pokemon2.default.getName(idVal, "ja");
            const zhName = resolveLocalNames(idVal)?.zh || import_pokemon2.default.getName(idVal, "zh-Hans");
            copy.cardName = copy.cardName.replace(zhName, jpName);
          } catch (e) {
          }
        } else if (targetRegion === "EN" && idVal >= 1 && idVal <= 1025) {
          try {
            const enName = import_pokemon2.default.getName(idVal, "en");
            const zhName = resolveLocalNames(idVal)?.zh || import_pokemon2.default.getName(idVal, "zh-Hans");
            copy.cardName = copy.cardName.replace(zhName, enName);
          } catch (e) {
          }
        }
        return copy;
      });
      return res.json({
        code: 200,
        msg: "success",
        data: { list: filteredList }
      });
    } catch (error) {
      console.error("PTCG Search failed:", error);
      return res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/ptcg/detail", async (req, res) => {
    const { setCode, cardIndex, isEnglish, region = "CS" } = req.query;
    if (!setCode || typeof setCode !== "string" || !cardIndex || typeof cardIndex !== "string") {
      return res.status(400).json({ error: "Missing setCode or cardIndex parameter" });
    }
    const cacheKey = `${setCode}-${cardIndex}-${region}`;
    if (translationCache[cacheKey]) {
      return res.json({
        code: 200,
        msg: "success",
        data: translationCache[cacheKey]
      });
    }
    if (isEnglish === "true") {
      try {
        const pTcgUrl = `https://api.pokemontcg.io/v2/cards?q=set.id:"${encodeURIComponent(setCode)}" number:"${encodeURIComponent(cardIndex)}"`;
        const response = await fetch(pTcgUrl);
        if (response.ok) {
          const json = await response.json();
          if (json.data && json.data.length > 0) {
            const card = json.data[0];
            const typeToLetter = (type) => {
              const map = {
                Grass: "G",
                Fire: "R",
                Water: "W",
                Lightning: "L",
                Psychic: "P",
                Fighting: "F",
                Darkness: "D",
                Metal: "M",
                Dragon: "N",
                Colorless: "C"
              };
              return map[type] || "C";
            };
            const mappedDetail = {
              code: 200,
              data: {
                name: card.name,
                nameEn: card.name,
                releaseDate: card.set.releaseDate,
                setCode: card.set.id,
                cardIndex: card.number,
                rarity: card.rarity || "Common",
                artist: card.artist || "Unknown",
                description: card.rules?.join("\n") || "",
                imageUrl: card.images?.large || card.images?.small,
                isEnglish: true,
                pokemonAttr: {
                  hp: card.hp || "100",
                  stage: card.subtypes?.[0] || "Basic",
                  energyType: typeToLetter(card.types?.[0] || "Colorless"),
                  attack: card.attacks?.map((att) => ({
                    cost: att.cost?.map((c) => typeToLetter(c)).join("") || "C",
                    name: att.name,
                    damage: att.damage || "",
                    text: att.text || ""
                  })) || []
                },
                regulationLegal: {
                  standard: card.legalities?.standard === "Legal"
                },
                regulationMark: card.regulationMark || ""
              }
            };
            return res.json(mappedDetail);
          }
        }
      } catch (e) {
        console.error("Failed to get detail from pokemontcg.io, falling back to tcg.mik.moe:", e);
      }
    }
    try {
      const response = await fetch("https://tcg.mik.moe/api/v3/card/card-detail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ setCode, cardIndex })
      });
      if (!response.ok) {
        throw new Error(`tcg.mik.moe detail API error: ${response.status}`);
      }
      const data = await response.json();
      if (data.code === 200 && data.data) {
        data.data = await translateCardDetail(data.data, region);
        translationCache[cacheKey] = data.data;
        saveTranslationCache();
      }
      return res.json(data);
    } catch (error) {
      console.error("PTCG Detail failed:", error);
      return res.status(500).json({ error: error.message });
    }
  });
  const abilityExplanationCache = /* @__PURE__ */ new Map();
  function getLocalAbilityExplanationByNames(cn, en) {
    const localDict = {
      "\u8302\u76DB": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u8349\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "overgrow": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u8349\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "\u731B\u706B": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u706B\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "blaze": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u706B\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "\u6FC0\u6D41": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u6C34\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "torrent": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u6C34\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "\u866B\u4E4B\u9884\u611F": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u866B\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "swarm": "\u5F53\u751F\u547D\u503C\uFF08HP\uFF09\u51CF\u5C11\u52301/3\u4EE5\u4E0B\u65F6\uFF0C\u866B\u5C5E\u6027\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u9AD850%\u3002",
      "\u9759\u7535": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u7684\u51E0\u7387\u4F7F\u5BF9\u624B\u9677\u5165\u9EBB\u75F9\u72B6\u6001\u3002",
      "static": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u7684\u51E0\u7387\u4F7F\u5BF9\u624B\u9677\u5165\u9EBB\u75F9\u72B6\u6001\u3002",
      "\u907F\u96F7\u9488": "\u5C06\u7535\u5C5E\u6027\u7684\u62DB\u5F0F\u5438\u5F15\u5230\u81EA\u5DF1\u8EAB\u4E0A\uFF0C\u5E76\u4F7F\u81EA\u5DF1\u7684\u7279\u653B\u63D0\u53471\u7EA7\uFF0C\u540C\u65F6\u4F7F\u8BE5\u62DB\u5F0F\u65E0\u6548\u3002",
      "lightningrod": "\u5C06\u7535\u5C5E\u6027\u7684\u62DB\u5F0F\u5438\u5F15\u5230\u81EA\u5DF1\u8EAB\u4E0A\uFF0C\u5E76\u4F7F\u81EA\u5DF1\u7684\u7279\u653B\u63D0\u53471\u7EA7\uFF0C\u540C\u65F6\u4F7F\u8BE5\u62DB\u5F0F\u65E0\u6548\u3002",
      "\u84C4\u7535": "\u53D7\u5230\u7535\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\u4E0D\u4F1A\u53D7\u5230\u4F24\u5BB3\uFF0C\u800C\u662F\u4F1A\u56DE\u590D\u76F8\u5F53\u4E8E\u6700\u5927HP 1/4\u7684\u751F\u547D\u3002",
      "voltabsorb": "\u53D7\u5230\u7535\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\u4E0D\u4F1A\u53D7\u5230\u4F24\u5BB3\uFF0C\u800C\u662F\u4F1A\u56DE\u590D\u76F8\u5F53\u4E8E\u6700\u5927HP 1/4\u7684\u751F\u547D\u3002",
      "\u50A8\u6C34": "\u53D7\u5230\u6C34\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\u4E0D\u4F1A\u53D7\u5230\u4F24\u5BB3\uFF0C\u800C\u662F\u4F1A\u56DE\u590D\u76F8\u5F53\u4E8E\u6700\u5927HP 1/4\u7684\u751F\u547D\u3002",
      "waterabsorb": "\u53D7\u5230\u6C34\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\u4E0D\u4F1A\u53D7\u5230\u4F24\u5BB3\uFF0C\u800C\u662F\u4F1A\u56DE\u590D\u76F8\u5F53\u4E8E\u6700\u5927HP 1/4\u7684\u751F\u547D\u3002",
      "\u5F15\u706B": "\u53D7\u5230\u706B\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5438\u6536\u706B\u7130\u5E76\u4F7F\u81EA\u5DF1\u7684\u706B\u5C5E\u6027\u62DB\u5F0F\u5A01\u529B\u63D0\u534750%\uFF0C\u540C\u65F6\u4F7F\u8BE5\u62DB\u5F0F\u65E0\u6548\u3002",
      "flashfire": "\u53D7\u5230\u706B\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5438\u6536\u706B\u7130\u5E76\u4F7F\u81EA\u5DF1\u7684\u706B\u5C5E\u6027\u62DB\u5F0F\u5A01\u529B\u63D0\u534750%\uFF0C\u540C\u65F6\u4F7F\u8BE5\u62DB\u5F0F\u65E0\u6548\u3002",
      "\u98D8\u6D6E": "\u514D\u75AB\u5730\u9762\u5C5E\u6027\u7684\u62DB\u5F0F\u3001\u6C99\u66B4\u5929\u6C14\u3001\u9ECF\u9ECF\u7F51\u548C\u6BD2\u83F1\u7B49\u573A\u5730\u6548\u679C\u3002",
      "levitate": "\u514D\u75AB\u5730\u9762\u5C5E\u6027\u7684\u62DB\u5F0F\u3001\u6C99\u66B4\u5929\u6C14\u3001\u9ECF\u9ECF\u7F51\u548C\u6BD2\u83F1\u7B49\u573A\u5730\u6548\u679C\u3002",
      "\u5A01\u5413": "\u51FA\u573A\u65F6\uFF0C\u4F7F\u5BF9\u624B\u6240\u6709\u5B9D\u53EF\u68A6\u7684\u653B\u51FB\u964D\u4F4E1\u7EA7\u3002",
      "intimidate": "\u51FA\u573A\u65F6\uFF0C\u4F7F\u5BF9\u624B\u6240\u6709\u5B9D\u53EF\u68A6\u7684\u653B\u51FB\u964D\u4F4E1\u7EA7\u3002",
      "\u52A0\u901F": "\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u81EA\u5DF1\u7684\u901F\u5EA6\u90FD\u4F1A\u63D0\u53471\u7EA7\u3002",
      "speedboost": "\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u81EA\u5DF1\u7684\u901F\u5EA6\u90FD\u4F1A\u63D0\u53471\u7EA7\u3002",
      "\u540C\u6B65": "\u5F53\u81EA\u5DF1\u9677\u5165\u707C\u4F24\u3001\u4E2D\u6BD2\u6216\u9EBB\u75F9\u72B6\u6001\u65F6\uFF0C\u4F1A\u5C06\u76F8\u540C\u7684\u5F02\u5E38\u72B6\u6001\u4F20\u7ED9\u5BF9\u624B\u3002",
      "synchronize": "\u5F53\u81EA\u5DF1\u9677\u5165\u707C\u4F24\u3001\u4E2D\u6BD2\u6216\u9EBB\u75F9\u72B6\u6001\u65F6\uFF0C\u4F1A\u5C06\u76F8\u540C\u7684\u5F02\u5E38\u72B6\u6001\u4F20\u7ED9\u5BF9\u624B\u3002",
      "\u4E0D\u5C48\u4E4B\u5FC3": "\u6BCF\u6B21\u9677\u5165\u754F\u7F29\u72B6\u6001\u65F6\uFF0C\u81EA\u5DF1\u7684\u901F\u5EA6\u90FD\u4F1A\u63D0\u53471\u7EA7\u3002",
      "steadfast": "\u6BCF\u6B21\u9677\u5165\u754F\u7F29\u72B6\u6001\u65F6\uFF0C\u81EA\u5DF1\u7684\u901F\u5EA6\u90FD\u4F1A\u63D0\u53471\u7EA7\u3002",
      "\u538B\u8FEB\u611F": "\u7ED9\u5BF9\u624B\u65BD\u52A0\u538B\u8FEB\u611F\uFF0C\u4F7F\u5176\u4F7F\u7528\u62DB\u5F0F\u65F6\u989D\u5916\u6D88\u80171\u70B9PP\u503C\u3002",
      "pressure": "\u7ED9\u5BF9\u624B\u65BD\u52A0\u538B\u8FEB\u611F\uFF0C\u4F7F\u5176\u4F7F\u7528\u62DB\u5F0F\u65F6\u989D\u5916\u6D88\u80171\u70B9PP\u503C\u3002",
      "\u590D\u773C": "\u81EA\u5DF1\u7684\u62DB\u5F0F\u547D\u4E2D\u7387\u63D0\u534730%\u3002",
      "compoundeyes": "\u81EA\u5DF1\u7684\u62DB\u5F0F\u547D\u4E2D\u7387\u63D0\u534730%\u3002",
      "\u575A\u786C": "\u5373\u4F7F\u53D7\u5230\u81F4\u6B7B\u653B\u51FB\uFF0CHP\u4E5F\u4E00\u5B9A\u4F1A\u7559\u4E0B1\u70B9\uFF08\u6EE1\u8840\u72B6\u6001\u4E0B\u89E6\u53D1\uFF09\uFF0C\u540C\u65F6\u514D\u75AB\u4E00\u51FB\u5FC5\u6740\u62DB\u5F0F\u3002",
      "\u7ED3\u5B9E": "\u5373\u4F7F\u53D7\u5230\u81F4\u6B7B\u653B\u51FB\uFF0CHP\u4E5F\u4E00\u5B9A\u4F1A\u7559\u4E0B1\u70B9\uFF08\u6EE1\u8840\u72B6\u6001\u4E0B\u89E6\u53D1\uFF09\uFF0C\u540C\u65F6\u514D\u75AB\u4E00\u51FB\u5FC5\u6740\u62DB\u5F0F\u3002",
      "sturdy": "\u5373\u4F7F\u53D7\u5230\u81F4\u6B7B\u653B\u51FB\uFF0CHP\u4E5F\u4E00\u5B9A\u4F1A\u7559\u4E0B1\u70B9\uFF08\u6EE1\u8840\u72B6\u6001\u4E0B\u89E6\u53D1\uFF09\uFF0C\u540C\u65F6\u514D\u75AB\u4E00\u51FB\u5FC5\u6740\u62DB\u5F0F\u3002",
      "\u518D\u751F\u529B": "\u9000\u573A\u5E76\u56DE\u5230\u540C\u884C\u961F\u4F0D\u4E2D\u65F6\uFF0C\u56DE\u590D\u6700\u5927HP\u76841/3\u3002",
      "regenerator": "\u9000\u573A\u5E76\u56DE\u5230\u540C\u884C\u961F\u4F0D\u4E2D\u65F6\uFF0C\u56DE\u590D\u6700\u5927HP\u76841/3\u3002",
      "\u5927\u529B\u58EB": "\u7269\u7406\u653B\u51FB\uFF08\u7269\u653B\uFF09\u7684\u6570\u503C\u4F1A\u53D8\u6210\u539F\u6765\u76842\u500D\u3002",
      "hugepower": "\u7269\u7406\u653B\u51FB\uFF08\u7269\u653B\uFF09\u7684\u6570\u503C\u4F1A\u53D8\u6210\u539F\u6765\u76842\u500D\u3002",
      "\u591A\u91CD\u9CDE\u7247": "\u5F53HP\u5168\u6EE1\u65F6\uFF0C\u53D7\u5230\u7684\u6240\u6709\u653B\u51FB\u4F24\u5BB3\u4F1A\u51CF\u534A\u3002",
      "multiscale": "\u5F53HP\u5168\u6EE1\u65F6\uFF0C\u53D7\u5230\u7684\u6240\u6709\u653B\u51FB\u4F24\u5BB3\u4F1A\u51CF\u534A\u3002",
      "\u6BC5\u529B": "\u9677\u5165\u5F02\u5E38\u72B6\u6001\u65F6\uFF0C\u81EA\u5DF1\u7684\u7269\u7406\u653B\u51FB\u4F1A\u63D0\u534750%\uFF0C\u4E14\u65E0\u89C6\u70E7\u4F24\u5BFC\u81F4\u7684\u653B\u51FB\u51CF\u534A\u6548\u679C\u3002",
      "guts": "\u9677\u5165\u5F02\u5E38\u72B6\u6001\u65F6\uFF0C\u81EA\u5DF1\u7684\u7269\u7406\u653B\u51FB\u4F1A\u63D0\u534750%\uFF0C\u4E14\u65E0\u89C6\u70E7\u4F24\u5BFC\u81F4\u7684\u653B\u51FB\u51CF\u534A\u6548\u679C\u3002",
      "\u753B\u76AE": "\u62B5\u6321\u4E00\u6B21\u5BF9\u624B\u653B\u51FB\u53D7\u5230\u7684\u4F24\u5BB3\uFF0C\u968F\u540E\u5F62\u6001\u6539\u53D8\u5E76\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "disguise": "\u62B5\u6321\u4E00\u6B21\u5BF9\u624B\u653B\u51FB\u53D7\u5230\u7684\u4F24\u5BB3\uFF0C\u968F\u540E\u5F62\u6001\u6539\u53D8\u5E76\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "\u81EA\u7136\u56DE\u590D": "\u56DE\u5230\u540C\u884C\u961F\u4F0D\u65F6\uFF0C\u6CBB\u6108\u81EA\u8EAB\u7684\u5F02\u5E38\u72B6\u6001\u3002",
      "naturalcure": "\u56DE\u5230\u540C\u884C\u961F\u4F0D\u65F6\uFF0C\u6CBB\u6108\u81EA\u8EAB\u7684\u5F02\u5E38\u72B6\u6001\u3002",
      "\u6280\u672F\u9AD8\u624B": "\u4F7F\u7528\u5A01\u529B\u5C0F\u4E8E\u6216\u7B49\u4E8E60\u7684\u62DB\u5F0F\u65F6\uFF0C\u5176\u5A01\u529B\u4F1A\u63D0\u534750%\u3002",
      "technician": "\u4F7F\u7528\u5A01\u529B\u5C0F\u4E8E\u6216\u7B49\u4E8E60\u7684\u62DB\u5F0F\u65F6\uFF0C\u5176\u5A01\u529B\u4F1A\u63D0\u534750%\u3002",
      "\u6076\u4F5C\u5267\u4E4B\u5FC3": "\u4F7F\u7528\u53D8\u5316\u62DB\u5F0F\u65F6\uFF0C\u62DB\u5F0F\u7684\u4F18\u5148\u5EA6+1\u3002",
      "prankster": "\u4F7F\u7528\u53D8\u5316\u62DB\u5F0F\u65F6\uFF0C\u62DB\u5F0F\u7684\u4F18\u5148\u5EA6+1\u3002",
      "\u575A\u786C\u8111\u888B": "\u4E0D\u4F1A\u53D7\u5230\u81EA\u8EAB\u62DB\u5F0F\u7684\u53CD\u4F5C\u7528\u529B\u4F24\u5BB3\uFF08\u5982\u649E\u51FB\u3001\u53CC\u5203\u5934\u9524\u7B49\uFF09\u3002",
      "rockhead": "\u4E0D\u4F1A\u53D7\u5230\u81EA\u8EAB\u62DB\u5F0F\u7684\u53CD\u4F5C\u7528\u529B\u4F24\u5BB3\uFF08\u5982\u649E\u51FB\u3001\u53CC\u5203\u5934\u9524\u7B49\uFF09\u3002",
      "\u6C99\u9690": "\u5728\u6C99\u66B4\u5929\u6C14\u4E0B\uFF0C\u95EA\u907F\u7387\u63D0\u534720%\uFF0C\u4E14\u514D\u53D7\u6C99\u66B4\u4F24\u5BB3\u3002",
      "sandveil": "\u5728\u6C99\u66B4\u5929\u6C14\u4E0B\uFF0C\u95EA\u907F\u7387\u63D0\u534720%\uFF0C\u4E14\u514D\u53D7\u6C99\u66B4\u4F24\u5BB3\u3002",
      "\u96EA\u9690": "\u5728\u4E0B\u96EA\u6216\u51B0\u96F9\u5929\u6C14\u4E0B\uFF0C\u95EA\u907F\u7387\u63D0\u534720%\uFF0C\u4E14\u514D\u53D7\u5929\u6C14\u4F24\u5BB3\u3002",
      "snowcloak": "\u5728\u4E0B\u96EA\u6216\u51B0\u96F9\u5929\u6C14\u4E0B\uFF0C\u95EA\u907F\u7387\u63D0\u534720%\uFF0C\u4E14\u514D\u53D7\u5929\u6C14\u4F24\u5BB3\u3002",
      "\u9510\u5229\u76EE\u5149": "\u547D\u4E2D\u7387\u4E0D\u4F1A\u88AB\u5BF9\u624B\u964D\u4F4E\uFF0C\u4E14\u5FFD\u89C6\u5BF9\u624B\u7684\u95EA\u907F\u7387\u63D0\u5347\u3002",
      "keeneye": "\u547D\u4E2D\u7387\u4E0D\u4F1A\u88AB\u5BF9\u624B\u964D\u4F4E\uFF0C\u4E14\u5FFD\u89C6\u5BF9\u624B\u7684\u95EA\u907F\u7387\u63D0\u5347\u3002",
      "\u7CBE\u795E\u529B": "\u514D\u75AB\u754F\u7F29\u72B6\u6001\uFF0C\u4E14\u514D\u75AB\u5A01\u5413\u3002",
      "innerfocus": "\u514D\u75AB\u754F\u7F29\u72B6\u6001\uFF0C\u4E14\u514D\u75AB\u5A01\u5413\u3002",
      "\u7C97\u7CD9\u76AE\u80A4": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5BF9\u624B\u4F1A\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "roughskin": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5BF9\u624B\u4F1A\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "\u94C1\u523A": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5BF9\u624B\u4F1A\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "ironbarbs": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u5BF9\u624B\u4F1A\u635F\u5931\u6700\u5927HP\u76841/8\u3002",
      "\u5929\u6069": "\u62DB\u5F0F\u7684\u8FFD\u52A0\u6548\u679C\uFF08\u5982\u9EBB\u75F9\u3001\u964D\u9632\u3001\u754F\u7F29\uFF09\u89E6\u53D1\u51E0\u7387\u7FFB\u500D\u3002",
      "serenegrace": "\u62DB\u5F0F\u7684\u8FFD\u52A0\u6548\u679C\uFF08\u5982\u9EBB\u75F9\u3001\u964D\u9632\u3001\u754F\u7F29\uFF09\u89E6\u53D1\u51E0\u7387\u7FFB\u500D\u3002",
      "\u5F3A\u8FD0": "\u62DB\u5F0F\u51FB\u4E2D\u8981\u5BB3\u7684\u51E0\u7387\u63D0\u53471\u7EA7\uFF08\u66F4\u5BB9\u6613\u51FB\u4E2D\u5BF9\u624B\u8981\u5BB3\uFF09\u3002",
      "superluck": "\u62DB\u5F0F\u51FB\u4E2D\u8981\u5BB3\u7684\u51E0\u7387\u63D0\u53471\u7EA7\uFF08\u66F4\u5BB9\u6613\u51FB\u4E2D\u5BF9\u624B\u8981\u5BB3\uFF09\u3002",
      "\u9002\u5E94\u529B": "\u4E0E\u81EA\u8EAB\u5C5E\u6027\u76F8\u540C\u7684\u62DB\u5F0F\u5A01\u529B\u63D0\u5347\uFF08\u62DB\u5F0F\u5C5E\u6027\u4E00\u81F4\u52A0\u6210\u4ECE1.5\u500D\u63D0\u5347\u81F32.0\u500D\uFF09\u3002",
      "adaptability": "\u4E0E\u81EA\u8EAB\u5C5E\u6027\u76F8\u540C\u7684\u62DB\u5F0F\u5A01\u529B\u63D0\u5347\uFF08\u62DB\u5F0F\u5C5E\u6027\u4E00\u81F4\u52A0\u6210\u4ECE1.5\u500D\u63D0\u5347\u81F32.0\u500D\uFF09\u3002",
      "\u98A4\u6296": "\u53D7\u5230\u6076\u3001\u5E7D\u7075\u3001\u866B\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u6216\u53D7\u5230\u5A01\u5413\u65F6\uFF0C\u901F\u5EA6\u63D0\u53471\u7EA7\u3002",
      "rattled": "\u53D7\u5230\u6076\u3001\u5E7D\u7075\u3001\u866B\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u6216\u53D7\u5230\u5A01\u5413\u65F6\uFF0C\u901F\u5EA6\u63D0\u53471\u7EA7\u3002",
      "\u9B54\u672F\u955C": "\u5C06\u5BF9\u624B\u4F7F\u7528\u7684\u53D8\u5316\u62DB\u5F0F\uFF08\u5982\u5BC4\u751F\u79CD\u5B50\u3001\u5F02\u5E38\u72B6\u6001\u7B49\uFF09\u53CD\u5F39\u7ED9\u5BF9\u624B\u3002",
      "magicbounce": "\u5C06\u5BF9\u624B\u4F7F\u7528\u7684\u53D8\u5316\u62DB\u5F0F\uFF08\u5982\u5BC4\u751F\u79CD\u5B50\u3001\u5F02\u5E38\u72B6\u6001\u7B49\uFF09\u53CD\u5F39\u7ED9\u5BF9\u624B\u3002",
      "\u9B54\u6CD5\u9632\u5B88": "\u514D\u75AB\u9664\u62DB\u5F0F\u76F4\u63A5\u4F24\u5BB3\u4EE5\u5916\u7684\u4E00\u5207\u95F4\u63A5\u4F24\u5BB3\uFF08\u5982\u6BD2\u3001\u6C99\u66B4\u3001\u53CD\u4F24\u3001\u5929\u6C14\u7B49\uFF09\u3002",
      "magicguard": "\u514D\u75AB\u9664\u62DB\u5F0F\u76F4\u63A5\u4F24\u5BB3\u4EE5\u5916\u7684\u4E00\u5207\u95F4\u63A5\u4F24\u5BB3\uFF08\u5982\u6BD2\u3001\u6C99\u66B4\u3001\u53CD\u4F24\u3001\u5929\u6C14\u7B49\uFF09\u3002",
      "\u6C34\u5E55": "\u514D\u53D7\u707C\u4F24\u72B6\u6001\u5F71\u54CD\u3002",
      "waterveil": "\u514D\u53D7\u707C\u4F24\u72B6\u6001\u5F71\u54CD\u3002",
      "\u7194\u5CA9\u94E0\u7532": "\u514D\u53D7\u51B0\u51BB\u72B6\u6001\u5F71\u54CD\u3002",
      "magmaarmor": "\u514D\u53D7\u51B0\u51BB\u72B6\u6001\u5F71\u54CD\u3002",
      "\u514D\u75AB": "\u514D\u53D7\u4E2D\u6BD2\u548C\u5267\u6BD2\u72B6\u6001\u5F71\u54CD\u3002",
      "immunity": "\u514D\u53D7\u4E2D\u6BD2\u548C\u5267\u6BD2\u72B6\u6001\u5F71\u54CD\u3002",
      "\u8FDF\u949D": "\u514D\u53D7\u7740\u8FF7\u3001\u6311\u8845\u548C\u5A01\u5413\u72B6\u6001\u5F71\u54CD\u3002",
      "oblivious": "\u514D\u53D7\u7740\u8FF7\u3001\u6311\u8845\u548C\u5A01\u5413\u72B6\u6001\u5F71\u54CD\u3002",
      "\u80C6\u602F": "\u751F\u547D\u503C\u964D\u5230\u4E00\u534A\u4EE5\u4E0B\u65F6\uFF0C\u5FC5\u5B9A\u4F1A\u9000\u573A\u5E76\u66FF\u6362\u961F\u4F0D\u4E2D\u7684\u5176\u4ED6\u5B9D\u53EF\u68A6\u3002",
      "wimpout": "\u751F\u547D\u503C\u964D\u5230\u4E00\u534A\u4EE5\u4E0B\u65F6\uFF0C\u5FC5\u5B9A\u4F1A\u9000\u573A\u5E76\u66FF\u6362\u961F\u4F0D\u4E2D\u7684\u5176\u4ED6\u5B9D\u53EF\u68A6\u3002",
      "\u9003\u8DD1": "\u5728\u4E0E\u91CE\u751F\u5B9D\u53EF\u68A6\u5BF9\u6218\u65F6\uFF0C\u5FC5\u5B9A\u80FD\u987A\u5229\u9003\u8DD1\u3002",
      "runaway": "\u5728\u4E0E\u91CE\u751F\u5B9D\u53EF\u68A6\u5BF9\u6218\u65F6\uFF0C\u5FC5\u5B9A\u80FD\u987A\u5229\u9003\u8DD1\u3002",
      "\u6361\u62FE": "\u5728\u6218\u6597\u7ED3\u675F\u540E\uFF0C\u670910%\u7684\u51E0\u7387\u6361\u5230\u5BF9\u624B\u6216\u91CE\u5916\u6389\u843D\u7684\u9053\u5177\u3002",
      "pickup": "\u5728\u6218\u6597\u7ED3\u675F\u540E\uFF0C\u670910%\u7684\u51E0\u7387\u6361\u5230\u5BF9\u624B\u6216\u91CE\u5916\u6389\u843D\u7684\u9053\u5177\u3002",
      "\u7ED3\u5B9E\u4E0B\u989A": "\u6240\u6709\u7684\u5543\u54AC\u7C7B\u62DB\u5F0F\uFF08\u5982\u54AC\u788E\u3001\u706B\u7130\u7259\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "strongjaw": "\u6240\u6709\u7684\u5543\u54AC\u7C7B\u62DB\u5F0F\uFF08\u5982\u54AC\u788E\u3001\u706B\u7130\u7259\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "\u9510\u5229\u4E4B\u7259": "\u6240\u6709\u7684\u5207\u5272\u7C7B\u62DB\u5F0F\uFF08\u5982\u7A7A\u6C14\u65A9\u3001\u53F6\u5203\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "sharpness": "\u6240\u6709\u7684\u5207\u5272\u7C7B\u62DB\u5F0F\uFF08\u5982\u7A7A\u6C14\u65A9\u3001\u53F6\u5203\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "\u94C1\u62F3": "\u6240\u6709\u7684\u62F3\u51FB\u7C7B\u62DB\u5F0F\uFF08\u5982\u706B\u7130\u62F3\u3001\u5F57\u661F\u62F3\u7B49\uFF09\u5A01\u529B\u63D0\u534720%\u3002",
      "ironfist": "\u6240\u6709\u7684\u62F3\u51FB\u7C7B\u62DB\u5F0F\uFF08\u5982\u706B\u7130\u62F3\u3001\u5F57\u661F\u62F3\u7B49\uFF09\u5A01\u529B\u63D0\u534720%\u3002",
      "\u53CB\u60C5\u9632\u5B88": "\u5F53\u81EA\u8EAB\u5728\u573A\u4E0A\u65F6\uFF0C\u540C\u4F34\u53D7\u5230\u7684\u653B\u51FB\u4F24\u5BB3\u4F1A\u51CF\u8F7B25%\u3002",
      "friendguard": "\u5F53\u81EA\u8EAB\u5728\u573A\u4E0A\u65F6\uFF0C\u540C\u4F34\u53D7\u5230\u7684\u653B\u51FB\u4F24\u5BB3\u4F1A\u51CF\u8F7B25%\u3002",
      "\u592A\u9633\u4E4B\u529B": "\u5728\u6674\u6717\u5929\u6C14\u4E0B\uFF0C\u7279\u6B8A\u653B\u51FB\uFF08\u7279\u653B\uFF09\u63D0\u534750%\uFF0C\u4F46\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\u6263\u51CF\u6700\u5927HP\u76841/8\u3002",
      "solarpower": "\u5728\u6674\u6717\u5929\u6C14\u4E0B\uFF0C\u7279\u6B8A\u653B\u51FB\uFF08\u7279\u653B\uFF09\u63D0\u534750%\uFF0C\u4F46\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\u6263\u51CF\u6700\u5927HP\u76841/8\u3002",
      "\u53F6\u7EFF\u7D20": "\u5728\u6674\u6717\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "chlorophyll": "\u5728\u6674\u6717\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "\u62E8\u6C99": "\u5728\u6C99\u66B4\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\uFF0C\u4E14\u514D\u75AB\u6C99\u66B4\u4F24\u5BB3\u3002",
      "sandrush": "\u5728\u6C99\u66B4\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\uFF0C\u4E14\u514D\u75AB\u6C99\u66B4\u4F24\u5BB3\u3002",
      "\u62E8\u96EA": "\u5728\u4E0B\u96EA\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "slushrush": "\u5728\u4E0B\u96EA\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "\u60A0\u6E38\u81EA\u5982": "\u5728\u4E0B\u96E8\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "swiftswim": "\u5728\u4E0B\u96E8\u5929\u6C14\u4E0B\uFF0C\u901F\u5EA6\u4F1A\u7FFB\u500D\u3002",
      "\u964D\u96E8": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u96E8\u5929\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "drizzle": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u96E8\u5929\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "\u65E5\u7167": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u6674\u6717\u5929\u6C14\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "drought": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u6674\u6717\u5929\u6C14\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "\u626C\u6C99": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u6C99\u66B4\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "sandstream": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u6C99\u66B4\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "\u964D\u96EA": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u51B0\u96F9/\u4E0B\u96EA\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "snowwarning": "\u51FA\u573A\u65F6\uFF0C\u4F1A\u628A\u5929\u6C14\u8F6C\u4E3A\u51B0\u96F9/\u4E0B\u96EA\uFF0C\u6301\u7EED5\u56DE\u5408\u3002",
      "\u8FC7\u6EE4": "\u53D7\u5230\u6548\u679C\u7EDD\u4F73\u7684\u653B\u51FB\u65F6\uFF0C\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u8F7B25%\u3002",
      "filter": "\u53D7\u5230\u6548\u679C\u7EDD\u4F73\u7684\u653B\u51FB\u65F6\uFF0C\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u8F7B25%\u3002",
      "\u575A\u786C\u5CA9\u77F3": "\u53D7\u5230\u6548\u679C\u7EDD\u4F73\u7684\u653B\u51FB\u65F6\uFF0C\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u8F7B25%\u3002",
      "solidrock": "\u53D7\u5230\u6548\u679C\u7EDD\u4F73\u7684\u653B\u51FB\u65F6\uFF0C\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u8F7B25%\u3002",
      "\u7EAF\u51C0\u4E4B\u8EAF": "\u81EA\u8EAB\u7684\u80FD\u529B\u6570\u503C\u4E0D\u4F1A\u88AB\u5BF9\u624B\u7684\u62DB\u5F0F\u6216\u7279\u6027\u964D\u4F4E\u3002",
      "clearbody": "\u81EA\u8EAB\u7684\u80FD\u529B\u6570\u503C\u4E0D\u4F1A\u88AB\u5BF9\u624B\u7684\u62DB\u5F0F\u6216\u7279\u6027\u964D\u4F4E\u3002",
      "\u767D\u8272\u70DF\u96FE": "\u81EA\u8EAB\u7684\u80FD\u529B\u6570\u503C\u4E0D\u4F1A\u88AB\u5BF9\u624B\u7684\u62DB\u5F0F\u6216\u7279\u6027\u964D\u4F4E\u3002",
      "whitesmoke": "\u81EA\u8EAB\u7684\u80FD\u529B\u6570\u503C\u4E0D\u4F1A\u88AB\u5BF9\u624B\u7684\u62DB\u5F0F\u6216\u7279\u6027\u964D\u4F4E\u3002",
      "\u7834\u683C": "\u5728\u653B\u51FB\u65F6\uFF0C\u53EF\u4EE5\u65E0\u89C6\u5BF9\u624B\u5F71\u54CD\u62DB\u5F0F\u5A01\u529B\u7684\u7279\u6027\uFF08\u5982\u575A\u786C\u3001\u795E\u5947\u5B88\u62A4\u7B49\uFF09\u3002",
      "moldbreaker": "\u5728\u653B\u51FB\u65F6\uFF0C\u53EF\u4EE5\u65E0\u89C6\u5BF9\u624B\u5F71\u54CD\u62DB\u5F0F\u5A01\u529B\u7684\u7279\u6027\uFF08\u5982\u575A\u786C\u3001\u795E\u5947\u5B88\u62A4\u7B49\uFF09\u3002",
      "\u5531\u53CD\u8C03": "\u81EA\u8EAB\u7684\u80FD\u529B\u53D8\u5316\u53D1\u751F\u9006\u8F6C\uFF08\u964D\u4F4E\u53D8\u6210\u63D0\u5347\uFF0C\u63D0\u5347\u53D8\u6210\u964D\u4F4E\uFF09\u3002",
      "contrary": "\u81EA\u8EAB\u7684\u80FD\u529B\u53D8\u5316\u53D1\u751F\u9006\u8F6C\uFF08\u964D\u4F4E\u53D8\u6210\u63D0\u5347\uFF0C\u63D0\u5347\u53D8\u6210\u964D\u4F4E\uFF09\u3002",
      "\u5F3A\u884C": "\u653E\u5F03\u62DB\u5F0F\u7684\u8FFD\u52A0\u6548\u679C\uFF0C\u4F7F\u8BE5\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u534730%\u3002",
      "sheerforce": "\u653E\u5F03\u62DB\u5F0F\u7684\u8FFD\u52A0\u6548\u679C\uFF0C\u4F7F\u8BE5\u62DB\u5F0F\u7684\u5A01\u529B\u63D0\u534730%\u3002",
      "\u51B0\u51BB\u4E4B\u8EAF": "\u5728\u4E0B\u96EA\u6216\u51B0\u96F9\u5929\u6C14\u4E0B\uFF0C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/16\u3002",
      "icebody": "\u5728\u4E0B\u96EA\u6216\u51B0\u96F9\u5929\u6C14\u4E0B\uFF0C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/16\u3002",
      "\u96E8\u76D8": "\u5728\u4E0B\u96E8\u5929\u6C14\u4E0B\uFF0C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/16\u3002",
      "raindish": "\u5728\u4E0B\u96E8\u5929\u6C14\u4E0B\uFF0C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/16\u3002",
      "\u6BD2\u7597": "\u5904\u4E8E\u4E2D\u6BD2\u72B6\u6001\u65F6\u4E0D\u4EC5\u4E0D\u4F1A\u635F\u5931\u751F\u547D\u503C\uFF0C\u53CD\u800C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/8\u3002",
      "poisonheal": "\u5904\u4E8E\u4E2D\u6BD2\u72B6\u6001\u65F6\u4E0D\u4EC5\u4E0D\u4F1A\u635F\u5931\u751F\u547D\u503C\uFF0C\u53CD\u800C\u6BCF\u56DE\u5408\u4F1A\u6062\u590D\u6700\u5927HP\u76841/8\u3002",
      "\u5E72\u71E5\u76AE\u80A4": "\u53D7\u5230\u6C34\u5C5E\u6027\u653B\u51FB\u6216\u5904\u4E8E\u96E8\u5929\u65F6\u6062\u590D\u751F\u547D\uFF0C\u4F46\u53D7\u5230\u706B\u5C5E\u6027\u62DB\u5F0F\u6216\u5904\u4E8E\u6674\u5929\u65F6\u4F1A\u627F\u53D7\u989D\u5916\u4F24\u5BB3\u3002",
      "dryskin": "\u53D7\u5230\u6C34\u5C5E\u6027\u653B\u51FB\u6216\u5904\u4E8E\u96E8\u5929\u65F6\u6062\u590D\u751F\u547D\uFF0C\u4F46\u53D7\u5230\u706B\u5C5E\u6027\u62DB\u5F0F\u6216\u5904\u4E8E\u6674\u5929\u65F6\u4F1A\u627F\u53D7\u989D\u5916\u4F24\u5BB3\u3002",
      "\u7EAF\u6734": "\u5728\u653B\u51FB\u548C\u53D7\u5230\u653B\u51FB\u65F6\uFF0C\u65E0\u89C6\u5BF9\u624B\u7684\u653B\u51FB\u3001\u9632\u5FA1\u3001\u7279\u653B\u3001\u7279\u9632\u7684\u80FD\u529B\u53D8\u5316\u3002",
      "unaware": "\u5728\u653B\u51FB\u548C\u53D7\u5230\u653B\u51FB\u65F6\uFF0C\u65E0\u89C6\u5BF9\u624B\u7684\u653B\u51FB\u3001\u9632\u5FA1\u3001\u7279\u653B\u3001\u7279\u9632\u7684\u80FD\u529B\u53D8\u5316\u3002",
      "\u65E0\u9632\u5B88": "\u5728\u573A\u4E0A\u65F6\uFF0C\u81EA\u8EAB\u4E0E\u5BF9\u624B\u6240\u4F7F\u7528\u7684\u6240\u6709\u62DB\u5F0F\u90FD\u5FC5\u5B9A\u547D\u4E2D\u3002",
      "noguard": "\u5728\u573A\u4E0A\u65F6\uFF0C\u81EA\u8EAB\u4E0E\u5BF9\u624B\u6240\u4F7F\u7528\u7684\u6240\u6709\u62DB\u5F0F\u90FD\u5FC5\u5B9A\u547D\u4E2D\u3002",
      "\u72D9\u51FB\u624B": "\u51FB\u4E2D\u8981\u5BB3\u65F6\u7684\u4F24\u5BB3\u63D0\u5347\uFF08\u4ECE1.5\u500D\u63D0\u5347\u81F32.25\u500D\uFF09\u3002",
      "sniper": "\u51FB\u4E2D\u8981\u5BB3\u65F6\u7684\u4F24\u5BB3\u63D0\u5347\uFF08\u4ECE1.5\u500D\u63D0\u5347\u81F32.25\u500D\uFF09\u3002",
      "\u8D85\u7EA7\u53D1\u5C04\u5668": "\u6240\u6709\u7684\u6CE2\u52A8\u548C\u6C14\u573A\u7C7B\u62DB\u5F0F\uFF08\u5982\u6076\u4E4B\u6CE2\u52A8\u3001\u6CE2\u5BFC\u5F39\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "megalauncher": "\u6240\u6709\u7684\u6CE2\u52A8\u548C\u6C14\u573A\u7C7B\u62DB\u5F0F\uFF08\u5982\u6076\u4E4B\u6CE2\u52A8\u3001\u6CE2\u5BFC\u5F39\u7B49\uFF09\u5A01\u529B\u63D0\u534750%\u3002",
      "\u575A\u786C\u722A\u5B50": "\u6240\u6709\u7684\u63A5\u89E6\u7C7B\u62DB\u5F0F\uFF08\u7EDD\u5927\u591A\u6570\u7269\u7406\u62DB\u5F0F\uFF09\u5A01\u529B\u63D0\u534730%\u3002",
      "toughclaws": "\u6240\u6709\u7684\u63A5\u89E6\u7C7B\u62DB\u5F0F\uFF08\u7EDD\u5927\u591A\u6570\u7269\u7406\u62DB\u5F0F\uFF09\u5A01\u529B\u63D0\u534730%\u3002",
      "\u78C1\u529B": "\u4F7F\u573A\u4E0A\u94A2\u5C5E\u6027 of \u5B9D\u53EF\u68A6\u65E0\u6CD5\u9000\u573A\u6216\u66FF\u6362\u3002",
      "magnetpull": "\u4F7F\u573A\u4E0A\u94A2\u5C5E\u6027 of \u5B9D\u53EF\u68A6\u65E0\u6CD5\u9000\u573A\u6216\u66FF\u6362\u3002",
      "\u5F71\u5B50\u6E38\u620F": "\u4F7F\u573A\u4E0A\u7684\u5BF9\u624B\u65E0\u6CD5\u9000\u573A\u6216\u66FF\u6362\uFF08\u9664\u975E\u5BF9\u624B\u62E5\u6709\u5E7D\u7075\u5C5E\u6027\u6216\u7C7B\u4F3C\u7279\u6027\uFF09\u3002",
      "\u8E29\u5F71": "\u4F7F\u573A\u4E0A\u7684\u5BF9\u624B\u65E0\u6CD5\u9000\u573A\u6216\u66FF\u6362\uFF08\u9664\u975E\u5BF9\u624B\u62E5\u6709\u5E7D\u7075\u5C5E\u6027\u6216\u7C7B\u4F3C\u7279\u6027\uFF09\u3002",
      "shadowtag": "\u4F7F\u573A\u4E0A\u7684\u5BF9\u624B\u65E0\u6CD5\u9000\u573A\u6216\u66FF\u6362\uFF08\u9664\u975E\u5BF9\u624B\u62E5\u6709\u5E7D\u7075\u5C5E\u6027\u6216\u7C7B\u4F3C\u7279\u6027\uFF09\u3002",
      "\u6BD2\u624B": "\u4F7F\u7528\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u5BF9\u624B\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u5BF9\u624B\u9677\u5165\u4E2D\u6BD2\u72B6\u6001\u3002",
      "poisontouch": "\u4F7F\u7528\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u5BF9\u624B\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u5BF9\u624B\u9677\u5165\u4E2D\u6BD2\u72B6\u6001\u3002",
      "\u6BD2\u523A": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u4E2D\u6BD2\u72B6\u6001\u3002",
      "poisonpoint": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u4E2D\u6BD2\u72B6\u6001\u3002",
      "\u706B\u7130\u4E4B\u8EAF": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u707C\u4F24\u72B6\u6001\u3002",
      "flamebody": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u707C\u4F24\u72B6\u6001\u3002",
      "\u5B62\u5B50": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u7761\u7720\u3001\u9EBB\u75F9\u6216\u4E2D\u6BD2\u72B6\u6001\u3002",
      "spore": "\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u670930%\u51E0\u7387\u4F7F\u653B\u51FB\u65B9\u9677\u5165\u7761\u7720\u3001\u9EBB\u75F9\u6216\u4E2D\u6BD2\u72B6\u6001\u3002",
      "\u788E\u88C2\u94E0\u7532": "\u53D7\u5230\u7269\u7406\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u81EA\u8EAB\u7684\u9632\u5FA1\u964D\u4F4E1\u7EA7\uFF0C\u4F46\u901F\u5EA6\u63D0\u53472\u7EA7\u3002",
      "weakarmor": "\u53D7\u5230\u7269\u7406\u62DB\u5F0F\u653B\u51FB\u65F6\uFF0C\u81EA\u8EAB\u7684\u9632\u5FA1\u964D\u4F4E1\u7EA7\uFF0C\u4F46\u901F\u5EA6\u63D0\u53472\u7EA7\u3002",
      "\u6012\u706B\u51B2\u5929": "\u751F\u547D\u503C\u56E0\u53D7\u5230\u4F24\u5BB3\u964D\u5230\u4E00\u534A\u4EE5\u4E0B\u65F6\uFF0C\u81EA\u8EAB\u7279\u6B8A\u653B\u51FB\uFF08\u7279\u653B\uFF09\u63D0\u53471\u7EA7\u3002",
      "berserk": "\u751F\u547D\u503C\u56E0\u53D7\u5230\u4F24\u5BB3\u964D\u5230\u4E00\u534A\u4EE5\u4E0B\u65F6\uFF0C\u81EA\u8EAB\u7279\u6B8A\u653B\u51FB\uFF08\u7279\u653B\uFF09\u63D0\u53471\u7EA7\u3002",
      "\u8D2A\u5403\u9B3C": "\u643A\u5E26\u7684\u6811\u679C\uFF08\u5982\u6587\u67DA\u679C\u7B49\uFF09\u89E6\u53D1HP\u95E8\u69DB\u4ECE1/4\u63D0\u524D\u81F31/2\u3002",
      "gluttony": "\u643A\u5E26\u7684\u6811\u679C\uFF08\u5982\u6587\u67DA\u679C\u7B49\uFF09\u89E6\u53D1HP\u95E8\u69DB\u4ECE1/4\u63D0\u524D\u81F31/2\u3002",
      "\u9CDE\u7C89": "\u514D\u75AB\u4EFB\u4F55\u62DB\u5F0F\u6240\u5E26\u6765\u7684\u8FFD\u52A0\u6548\u679C\uFF08\u5982\u8FFD\u52A0\u964D\u9632\u3001\u8FFD\u52A0\u9EBB\u75F9\u6216\u8FFD\u52A0\u9000\u7F29\u7B49\uFF09\u3002",
      "shielddust": "\u514D\u75AB\u4EFB\u4F55\u62DB\u5F0F\u6240\u5E26\u6765\u7684\u8FFD\u52A0\u6548\u679C\uFF08\u5982\u8FFD\u52A0\u964D\u9632\u3001\u8FFD\u52A0\u9EBB\u75F9\u6216\u8FFD\u52A0\u9000\u7F29\u7B49\uFF09\u3002",
      "\u9694\u97F3": "\u4E0D\u53D7\u4EFB\u4F55\u58F0\u97F3\u62DB\u5F0F\uFF08\u5982\u5DE8\u58F0\u3001\u5531\u6B4C\u3001\u5486\u54EE\u3001\u706D\u4EA1\u4E4B\u6B4C\u7B49\uFF09\u7684\u5F71\u54CD\u3002",
      "soundproof": "\u4E0D\u53D7\u4EFB\u4F55\u58F0\u97F3\u62DB\u5F0F\uFF08\u5982\u5DE8\u58F0\u3001\u5531\u6B4C\u3001\u5486\u54EE\u3001\u706D\u4EA1\u4E4B\u6B4C\u7B49\uFF09\u7684\u5F71\u54CD\u3002",
      "\u987A\u624B\u7275\u7F8A": "\u5728\u81EA\u8EAB\u6CA1\u6709\u643A\u5E26\u9053\u5177\u65F6\uFF0C\u53D7\u5230\u5BF9\u624B\u63A5\u89E6\u653B\u51FB\u540E\u4F1A\u593A\u53D6\u5BF9\u624B\u643A\u5E26\u7684\u9053\u5177\u3002",
      "magician": "\u5728\u81EA\u8EAB\u6CA1\u6709\u643A\u5E26\u9053\u5177\u65F6\uFF0C\u53D7\u5230\u5BF9\u624B\u63A5\u89E6\u653B\u51FB\u540E\u4F1A\u593A\u53D6\u5BF9\u624B\u643A\u5E26\u7684\u9053\u5177\u3002",
      "\u6E7F\u6C14": "\u4EFB\u4F55\u5B9D\u53EF\u68A6\u90FD\u65E0\u6CD5\u4F7F\u7528\u81EA\u7206\u3001\u5927\u7206\u70B8\u7B49\u7206\u70B8\u6027\u62DB\u5F0F\uFF0C\u4E14\u5F15\u7206\u7279\u6027\u5931\u6548\u3002",
      "damp": "\u4EFB\u4F55\u5B9D\u53EF\u68A6\u90FD\u65E0\u6CD5\u4F7F\u7528\u81EA\u7206\u3001\u5927\u7206\u70B8\u7B49\u7206\u70B8\u6027\u62DB\u5F0F\uFF0C\u4E14\u5F15\u7206\u7279\u6027\u5931\u6548\u3002",
      "\u786C\u58F3\u76D4\u7532": "\u4FDD\u62A4\u81EA\u8EAB\uFF0C\u4F7F\u5BF9\u624B\u7684\u4EFB\u4F55\u62DB\u5F0F\u90FD\u65E0\u6CD5\u51FB\u4E2D\u81EA\u8EAB\u7684\u8981\u5BB3\u3002",
      "shellarmor": "\u4FDD\u62A4\u81EA\u8EAB\uFF0C\u4F7F\u5BF9\u624B\u7684\u4EFB\u4F55\u62DB\u5F0F\u90FD\u65E0\u6CD5\u51FB\u4E2D\u81EA\u8EAB\u7684\u8981\u5BB3\u3002",
      "\u6218\u6597\u76D4\u7532": "\u4FDD\u62A4\u81EA\u8EAB\uFF0C\u4F7F\u5BF9\u624B\u7684\u4EFB\u4F55\u62DB\u5F0F\u90FD\u65E0\u6CD5\u51FB\u4E2D\u81EA\u8EAB\u7684\u8981\u5BB3\u3002",
      "battlearmor": "\u4FDD\u62A4\u81EA\u8EAB\uFF0C\u4F7F\u5BF9\u624B\u7684\u4EFB\u4F55\u62DB\u5F0F\u90FD\u65E0\u6CD5\u51FB\u4E2D\u81EA\u8EAB\u7684\u8981\u5BB3\u3002",
      "\u67D4\u8F6F": "\u514D\u53D7\u9EBB\u75F9\u72B6\u6001\u7684\u5F71\u54CD\u3002",
      "limber": "\u514D\u53D7\u9EBB\u75F9\u72B6\u6001\u7684\u5F71\u54CD\u3002",
      "\u4EB2\u5B50\u7231": "\u8FDE\u7EED\u653B\u51FB\u4E24\u6B21\u3002\u7B2C\u4E8C\u6B21\u653B\u51FB\u4F1A\u9020\u621025%\u7684\u989D\u5916\u4F24\u5BB3\uFF08\u4EC5\u9650\u90E8\u5206\u8D85\u7EA7\u8FDB\u5316\u5B9D\u53EF\u68A6\uFF09\u3002",
      "parentalbond": "\u8FDE\u7EED\u653B\u51FB\u4E24\u6B21\u3002\u7B2C\u4E8C\u6B21\u653B\u51FB\u4F1A\u9020\u621025%\u7684\u989D\u5916\u4F24\u5BB3\uFF08\u4EC5\u9650\u90E8\u5206\u8D85\u7EA7\u8FDB\u5316\u5B9D\u5173\u5B9D\u53EF\u68A6\uFF09\u3002"
    };
    const normCn = cn.toLowerCase().replace(/[\s\(\)\/]/g, "").trim();
    const normEn = en.toLowerCase().replace(/[\s\(\)\/\-]/g, "").trim();
    if (normCn && localDict[normCn]) return localDict[normCn];
    if (normEn && localDict[normEn]) return localDict[normEn];
    for (const key of Object.keys(localDict)) {
      if (normCn && (key.includes(normCn) || normCn.includes(key))) {
        return localDict[key];
      }
      if (normEn && (key.includes(normEn) || normEn.includes(key))) {
        return localDict[key];
      }
    }
    return null;
  }
  app.get("/api/ability-explanation", async (req, res) => {
    const rawName = (req.query.name || "").trim();
    if (!rawName) {
      return res.status(400).json({ error: "Ability name is required." });
    }
    if (abilityExplanationCache.has(rawName)) {
      return res.json({ explanation: abilityExplanationCache.get(rawName) });
    }
    const parts = rawName.split("/").map((p) => p.trim()).filter(Boolean);
    const explanations = [];
    for (const part of parts) {
      const cnMatch = part.match(/[\u4e00-\u9fa5]+/);
      const cnName = cnMatch ? cnMatch[0].trim() : "";
      const enMatch = part.match(/\(([^)]+)\)/);
      const enName = enMatch ? enMatch[1].trim() : "";
      let explanation = "";
      const localExp = getLocalAbilityExplanationByNames(cnName, enName);
      if (localExp) {
        explanation = localExp;
      } else if (isGeminiAvailable()) {
        try {
          const prompt = `You are a Pokemon battle and mechanics expert. Explain the Pokemon ability "${part}" (specifically focusing on "${cnName || enName}") in simple, accurate, and official Chinese (Simplified Chinese / zh-Hans). 
Explain what it does in battles in 1-2 clear, helpful sentences.
Return ONLY the explanation, without intro, wrapping, or markdown code blocks.`;
          const response = await generateContentWithRetry({
            model: "gemini-3.5-flash",
            contents: prompt
          });
          if (response.text) {
            explanation = response.text.trim();
          }
        } catch (err) {
          console.warn(`Failed to fetch ability explanation for ${part} from Gemini:`, err);
          handleGeminiError(err);
        }
      }
      if (!explanation) {
        const name = cnName || enName || part;
        let guessEffect = "";
        if (name.includes("\u9632\u5B88") || name.includes("\u9632\u62A4") || name.includes("\u62A4\u7F69") || name.includes("\u94E0\u7532") || name.includes("\u58F3") || name.includes("\u76FE") || name.includes("\u575A\u786C") || name.includes("\u7ED3\u5B9E")) {
          guessEffect = "\u80FD\u5728\u6218\u6597\u4E2D\u63D0\u4F9B\u51FA\u8272\u7684\u9632\u5B88\u4FDD\u62A4\uFF0C\u514D\u53D7\u81F4\u547D\u4F24\u5BB3\u6216\u8005\u51CF\u8F7B\u7279\u5B9A\u653B\u51FB\u6240\u9020\u6210\u7684\u4F24\u5BB3\u3002";
        } else if (name.includes("\u706B") || name.includes("\u7130") || name.includes("\u70ED") || name.includes("\u708E") || name.includes("\u70BD")) {
          guessEffect = "\u4E0E\u706B\u5C5E\u6027\u76F8\u5173\u7684\u6E29\u70ED\u529B\u91CF\u3002\u5728\u53D7\u5230\u706B\u5C5E\u6027\u62DB\u5F0F\u6216\u5904\u4E8E\u7279\u5B9A\u5929\u6C14\u4E0B\u589E\u5F3A\u81EA\u8EAB\uFF0C\u6216\u8005\u5728\u53D7\u5230\u63A5\u89E6\u65F6\u4F7F\u5BF9\u624B\u9677\u5165\u707C\u4F24\u3002";
        } else if (name.includes("\u6C34") || name.includes("\u96E8") || name.includes("\u6F6E") || name.includes("\u6D41") || name.includes("\u6E7F")) {
          guessEffect = "\u4E0E\u6C34\u5C5E\u6027\u76F8\u5173\u7684\u6ECB\u6DA6\u529B\u91CF\u3002\u5728\u96E8\u5929\u6216\u53D7\u5230\u6C34\u5C5E\u6027\u62DB\u5F0F\u653B\u51FB\u65F6\u6062\u590D\u751F\u547D\u503C\uFF0C\u6216\u8005\u589E\u5F3A\u81EA\u8EAB\u7684\u5C5E\u6027\u62DB\u5F0F\u5A01\u529B\u3002";
        } else if (name.includes("\u96F7") || name.includes("\u7535") || name.includes("\u78C1") || name.includes("\u95EA") || name.includes("\u84C4")) {
          guessEffect = "\u4E0E\u7535\u5C5E\u6027\u76F8\u5173\u7684\u5BFC\u7535\u78C1\u529B\u3002\u53D7\u5230\u7535\u5C5E\u6027\u62DB\u5F0F\u65F6\u65E0\u6548\u5316\u4F24\u5BB3\u5E76\u63D0\u5347\u81EA\u8EAB\uFF0C\u6216\u8005\u4F7F\u653B\u51FB\u7684\u5BF9\u624B\u9677\u5165\u9EBB\u75F9\u72B6\u6001\u3002";
        } else if (name.includes("\u6BD2") || name.includes("\u5B62") || name.includes("\u523A") || name.includes("\u6BD2")) {
          guessEffect = "\u5177\u5907\u5267\u6BD2\u6216\u5E26\u523A\u7684\u5916\u76AE\uFF0C\u5728\u53D7\u5230\u63A5\u89E6\u7C7B\u62DB\u5F0F\u653B\u51FB\u6216\u4E3B\u52A8\u653B\u51FB\u65F6\uFF0C\u6709\u5F88\u9AD8\u51E0\u7387\u4F7F\u5BF9\u624B\u9677\u5165\u4E2D\u6BD2\u6216\u5F02\u5E38\u72B6\u6001\u3002";
        } else if (name.includes("\u98DE") || name.includes("\u7FBD") || name.includes("\u98CE") || name.includes("\u7A7A") || name.includes("\u7FFC") || name.includes("\u98D8")) {
          guessEffect = "\u501F\u7531\u5FA1\u98CE\u6216\u98DE\u884C\u7684\u8F7B\u76C8\u59FF\u6001\uFF0C\u80FD\u591F\u589E\u52A0\u81EA\u8EAB\u7684\u901F\u5EA6\u4E0E\u95EA\u907F\uFF0C\u6216\u8005\u514D\u53D7\u5730\u9762\u5C5E\u6027\u62DB\u5F0F\u548C\u6C99\u66B4\u7B49\u573A\u5730\u6548\u679C\u7684\u5F71\u54CD\u3002";
        } else if (name.includes("\u6012") || name.includes("\u6597") || name.includes("\u6218") || name.includes("\u529B") || name.includes("\u62F3") || name.includes("\u5F3A") || name.includes("\u731B")) {
          guessEffect = "\u6FC0\u53D1\u81EA\u8EAB\u7684\u6F8E\u6E43\u6597\u5FD7\u6216\u808C\u8089\u529B\u91CF\u3002\u5728\u751F\u547D\u503C\u964D\u4F4E\u3001\u53D7\u5230\u7279\u5B9A\u5C5E\u6027\u4F24\u5BB3\u6216\u4F7F\u7528\u7279\u5B9A\u62DB\u5F0F\u65F6\uFF0C\u5927\u5E45\u5EA6\u63D0\u5347\u81EA\u8EAB\u7684\u653B\u51FB\u529B\u4E0E\u5A01\u529B\u3002";
        } else if (name.includes("\u901F") || name.includes("\u654F") || name.includes("\u8F7B") || name.includes("\u6377") || name.includes("\u8DD1") || name.includes("\u8FC5")) {
          guessEffect = "\u6781\u5176\u654F\u6377\u7684\u795E\u901F\u8EAB\u624B\u3002\u5728\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u3001\u6216\u8005\u89E6\u53D1\u7279\u5B9A\u7684\u5929\u6C14/\u9053\u5177\u72B6\u6001\u65F6\uFF0C\u6210\u500D\u63D0\u5347\u81EA\u8EAB\u7684\u901F\u5EA6\u3002";
        } else if (name.includes("\u56DE\u590D") || name.includes("\u6CBB\u6108") || name.includes("\u7597") || name.includes("\u8EAF") || name.includes("\u4F53") || name.includes("\u66F4") || name.includes("\u518D")) {
          guessEffect = "\u62E5\u6709\u5F3A\u5927\u4E14\u6301\u4E45\u7684\u81EA\u6108\u4E0E\u751F\u547D\u529B\u3002\u80FD\u5728\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u3001\u66FF\u6362\u9000\u573A\u3001\u6216\u6CBB\u6108\u81EA\u8EAB\u5F02\u5E38\u72B6\u6001\u65F6\u5FEB\u901F\u56DE\u590D\u751F\u547D\u3002";
        } else if (name.includes("\u6C14") || name.includes("\u52BF") || name.includes("\u611F") || name.includes("\u5A01") || name.includes("\u77B3") || name.includes("\u773C")) {
          guessEffect = "\u901A\u8FC7\u6563\u53D1\u5F3A\u5927\u7684\u7CBE\u795E\u5A01\u538B\u6216\u9510\u5229\u7684\u76EE\u5149\uFF0C\u5728\u51FA\u573A\u65F6\u524A\u5F31\u5BF9\u624B\u7684\u653B\u51FB\u5C5E\u6027\uFF0C\u6216\u4F7F\u5176\u80FD\u91CF\u62DB\u5F0F\u6D88\u8017\u52A0\u500D\u3002";
        } else if (name.includes("\u5FC3") || name.includes("\u610F") || name.includes("\u9B42") || name.includes("\u9B44") || name.includes("\u795E") || name.includes("\u7EAF") || name.includes("\u9759")) {
          guessEffect = "\u4E13\u6CE8\u4E8E\u5185\u5FC3\u7684\u7CBE\u795E\u610F\u5FD7\u3002\u514D\u53D7\u6050\u60E7\u3001\u6DF7\u4E71\u3001\u7740\u8FF7\u3001\u6311\u8845\u7B49\u5FC3\u7075\u72B6\u6001\u7684\u5F71\u54CD\uFF0C\u6216\u8005\u5728\u5371\u673A\u65F6\u523B\u63D0\u5347\u901F\u5EA6\u4E0E\u7279\u653B\u3002";
        } else {
          guessEffect = "\u6B64\u5B9D\u53EF\u68A6\u72EC\u7279\u7684\u6F5C\u80FD\u7279\u6027\uFF0C\u5728\u5BF9\u6218\u6216\u63A2\u7D22\u4E2D\u80FD\u6FC0\u53D1\u610F\u60F3\u4E0D\u5230\u7684\u6548\u679C\u4E0E\u52A0\u6210\uFF0C\u4E3A\u961F\u4F0D\u5E26\u6765\u6781\u9AD8\u7684\u6218\u672F\u914D\u5408\u4EF7\u503C\u3002";
        }
        explanation = `\u8FD9\u662F\u540D\u4E3A"${name}"\u7684\u5B9D\u53EF\u68A6\u4E13\u5C5E\u7279\u6027\u3002${guessEffect}`;
      }
      if (parts.length > 1) {
        explanations.push(`\u3010${part}\u3011
${explanation}`);
      } else {
        explanations.push(explanation);
      }
    }
    const combinedExplanation = explanations.join("\n\n");
    abilityExplanationCache.set(rawName, combinedExplanation);
    return res.json({ explanation: combinedExplanation });
  });
  const pokemonDetailsCache = /* @__PURE__ */ new Map();
  const abilityCache = /* @__PURE__ */ new Map();
  const movesCache = /* @__PURE__ */ new Map();
  function hasChinese(str) {
    return /[\u4e00-\u9fa5]/.test(str);
  }
  function translateAbilitiesLocally(abilitiesList) {
    const translatedParts = abilitiesList.map((ab) => {
      const target = ab.toLowerCase().replace(/[^a-z0-9]/g, "").trim();
      for (const p of POKEMON_LIST) {
        if (p.ability) {
          const parts = p.ability.split("/");
          for (const part of parts) {
            const match = part.match(/([^\(]+)\(([^\)]+)\)/);
            if (match) {
              const cn = match[1].trim();
              const en = match[2].trim();
              const enNorm = en.toLowerCase().replace(/[^a-z0-9]/g, "");
              if (enNorm === target) {
                const isHidden = part.includes("(\u9690)");
                return `${cn} (${en})${isHidden ? " (\u9690)" : ""}`;
              }
            }
          }
        }
      }
      return `${ab} (${ab})`;
    });
    const uniqueParts = Array.from(new Set(translatedParts));
    return uniqueParts.join(" / ");
  }
  app.get("/api/pokemon-details/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: "Invalid Pokemon ID. Must be between 1 and 1025." });
    }
    if (pokemonDetailsCache.has(id)) {
      return res.json(pokemonDetailsCache.get(id));
    }
    const localPoke = POKEMON_LIST.find((p) => p.id === id);
    const isGeneric = !localPoke || !localPoke.description || localPoke.description.includes("\u53D1\u73B0\u4E8E\u7B2C") && localPoke.description.includes("\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6");
    if (localPoke && !isGeneric) {
      const result = {
        id: localPoke.id,
        name: localPoke.name,
        nameEn: localPoke.nameEn,
        types: localPoke.types,
        stats: localPoke.stats,
        height: localPoke.height,
        weight: localPoke.weight,
        ability: localPoke.ability,
        description: localPoke.description
      };
      pokemonDetailsCache.set(id, result);
      return res.json(result);
    }
    try {
      let pRes = null;
      let sRes = null;
      let fetchedSuccessfully = false;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5e3);
        try {
          [pRes, sRes] = await Promise.all([
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then((r) => {
              if (!r.ok) throw new Error(`PokeAPI pokemon fetch failed for ${id}`);
              return r.json();
            }),
            fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, { signal: controller.signal }).then((r) => {
              if (!r.ok) throw new Error(`PokeAPI species fetch failed for ${id}`);
              return r.json();
            })
          ]);
          fetchedSuccessfully = true;
        } finally {
          clearTimeout(timeoutId);
        }
      } catch (fetchErr) {
        console.warn(`PokeAPI fetch for ID ${id} timed out or failed, using high-fidelity Gemini fallback. Error:`, fetchErr.message || fetchErr);
      }
      if (fetchedSuccessfully && pRes && sRes) {
        let nameZhObj = sRes.names.find((n) => n.language.name.toLowerCase() === "zh-hans");
        if (!nameZhObj) {
          nameZhObj = sRes.names.find((n) => n.language.name.toLowerCase() === "zh-hant");
        }
        if (!nameZhObj) {
          nameZhObj = sRes.names.find((n) => {
            const l = n.language.name.toLowerCase();
            return l === "zh" || l.startsWith("zh-");
          });
        }
        let nameZh = nameZhObj ? nameZhObj.name : localPoke ? localPoke.name : "";
        if (CHINESE_NAME_OVERRIDES[id]) {
          nameZh = CHINESE_NAME_OVERRIDES[id];
        }
        const nameEnObj = sRes.names.find((n) => n.language.name === "en");
        const nameEn = nameEnObj ? nameEnObj.name : localPoke ? localPoke.nameEn : "";
        let zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry) => {
          return entry.language.name.toLowerCase() === "zh-hans";
        });
        if (zhFlavorTextEntries.length === 0) {
          zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry) => {
            return entry.language.name.toLowerCase() === "zh-hant";
          });
        }
        if (zhFlavorTextEntries.length === 0) {
          zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry) => {
            const l = entry.language.name.toLowerCase();
            return l === "zh" || l.startsWith("zh-");
          });
        }
        let desc = "";
        if (zhFlavorTextEntries.length > 0) {
          desc = zhFlavorTextEntries[zhFlavorTextEntries.length - 1].flavor_text.replace(/[\n\f\r\t]/g, " ").replace(/\s+/g, " ").trim();
        }
        const statsObj = {
          hp: pRes.stats.find((s) => s.stat.name === "hp")?.base_stat || 50,
          attack: pRes.stats.find((s) => s.stat.name === "attack")?.base_stat || 50,
          defense: pRes.stats.find((s) => s.stat.name === "defense")?.base_stat || 50,
          spAtk: pRes.stats.find((s) => s.stat.name === "special-attack")?.base_stat || 50,
          spDef: pRes.stats.find((s) => s.stat.name === "special-defense")?.base_stat || 50,
          speed: pRes.stats.find((s) => s.stat.name === "speed")?.base_stat || 50
        };
        const height = pRes.height / 10;
        const weight = pRes.weight / 10;
        const types = pRes.types.map((t) => {
          const typeName = t.type.name;
          return typeName.charAt(0).toUpperCase() + typeName.slice(1);
        });
        const abilitiesList = pRes.abilities.map((a) => {
          const abName = a.ability.name.replace("-", " ");
          return abName.charAt(0).toUpperCase() + abName.slice(1);
        });
        let abilityStr = translateAbilitiesLocally(abilitiesList);
        const translatedSuccessfully = hasChinese(abilityStr);
        if (!translatedSuccessfully && isGeminiAvailable()) {
          try {
            const translationPrompt = `You are a Pokemon data expert. Please translate these Pokemon abilities into official Chinese translation (Simplified Chinese / zh-Hans only), e.g. 'Overgrow' -> '\u8302\u76DB', 'Static' -> '\u9759\u7535'.
Input abilities list: "${abilitiesList.join(", ")}" for Pokemon "${nameZh || nameEn}".
Return ONLY the formatted Chinese translation (using Simplified Chinese only) with English in parentheses, like: "\u8302\u76DB (Overgrow)" or "\u9759\u7535 (Static) / \u907F\u96F7\u9488 (Lightning Rod) (\u9690)". Do not include other conversational text or explanation.`;
            const response = await generateContentWithRetry({
              model: "gemini-3.5-flash",
              contents: translationPrompt,
              config: {
                temperature: 0.2
              }
            });
            if (response.text) {
              abilityStr = response.text.trim();
            }
          } catch (geminiErr) {
            console.warn("Failed to translate abilities via Gemini, fallback to local database:", geminiErr);
            handleGeminiError(geminiErr);
            if (localPoke && localPoke.ability) {
              abilityStr = localPoke.ability;
            }
          }
        } else if (!translatedSuccessfully && localPoke && localPoke.ability) {
          abilityStr = localPoke.ability;
        }
        if (!desc && isGeminiAvailable()) {
          try {
            const refName = localPoke ? localPoke.name : "";
            const descPrompt = `Provide the official Pok\xE9dex description (\u56FE\u9274\u4ECB\u7ECD/\u63CF\u8FF0) in Chinese (zh-Hans) for Pokemon "${nameZh || refName || nameEn}" which is a ${types.join("/")} type Pokemon. Keep it authentic and accurate to the Pokemon games (like Scarlet/Violet, Legends Arceus, Sword/Shield). Do NOT use generic templates like "xxx is a Gen X Pokemon". Keep it as a beautiful, immersive paragraph of 2-3 sentences.`;
            const response = await generateContentWithRetry({
              model: "gemini-3.5-flash",
              contents: descPrompt
            });
            if (response.text) {
              desc = response.text.trim();
            }
          } catch (geminiErr) {
            console.warn("Failed to generate description via Gemini:", geminiErr);
            handleGeminiError(geminiErr);
            if (localPoke && localPoke.description) {
              desc = localPoke.description;
            }
          }
        } else if (!desc && localPoke) {
          desc = localPoke.description;
        }
        const result = {
          id,
          name: CHINESE_NAME_OVERRIDES[id] || nameZh || nameEn || pRes.name,
          nameEn: nameEn || pRes.name,
          types,
          stats: statsObj,
          height,
          weight,
          ability: abilityStr,
          description: desc || `${CHINESE_NAME_OVERRIDES[id] || nameZh || nameEn} is a Pokemon of type ${types.join("/")}.`
        };
        pokemonDetailsCache.set(id, result);
        return res.json(result);
      }
      if (isGeminiAvailable()) {
        console.log(`Querying Gemini 3.5 Flash for high-quality official details of Pokemon #${id}...`);
        const refName = localPoke ? localPoke.name : "";
        const refNameEn = localPoke ? localPoke.nameEn : "";
        const fallbackPrompt = `You are an official Pokemon master and Pok\xE9dex data expert. 
Provide the real, official, and highly accurate details for the National Pok\xE9dex Pokemon "${refName}" ("${refNameEn}") with ID #${id}.
This must be the actual official data from the official Pokemon games (like Pok\xE9mon Scarlet/Violet, Sword/Shield, Sun/Moon, etc.).

For the description field:
- Provide the actual official Pok\xE9dex description (\u56FE\u9274\u4ECB\u7ECD/\u63CF\u8FF0) in Chinese (zh-Hans), exactly as it appears in the official game Pok\xE9dexes.
- DO NOT use generic or procedurally generated templates like "xxx\u662F\u53D1\u73B0\u4E8E\u7B2Cx\u4E16\u4EE3\u7684\u5B9D\u53EF\u68A6\uFF0C\u5B83\u7684\u5C5E\u6027\u662Fxxx" under any circumstances.
- Provide a detailed and authentic explanation of its biology, habits, and legend (2-4 sentences in elegant, official Chinese).

Return a JSON object in this format (do not include any markdown code blocks, return ONLY raw JSON):
{
  "name": "${CHINESE_NAME_OVERRIDES[id] || refName || "Official Chinese Name"}",
  "nameEn": "${refNameEn || "Official English Name"}",
  "types": ["Type1", "Type2"], (using English names capitalized, e.g., "Grass", "Poison", "Water", "Fire")
  "stats": {
    "hp": hp_stat_number,
    "attack": attack_stat_number,
    "defense": defense_stat_number,
    "spAtk": special_attack_stat_number,
    "spDef": special_defense_stat_number,
    "speed": speed_stat_number
  },
  "height": height_in_meters,
  "weight": weight_in_kg,
  "ability": "Official main ability in Chinese with English in parenthesis, e.g. \u8302\u76DB (Overgrow)",
  "description": "Authentic official Chinese Pokedex flavor text (e.g. \u80CC\u4E0A\u6709\u4E00\u9897\u4ECE\u8BDE\u751F\u8D77\u5C31\u6709\u7684\u690D\u7269\u79CD\u5B50\u3002\u968F\u7740\u8EAB\u4F53\u957F\u5927\uFF0C\u79CD\u5B50\u4E5F\u4F1A\u6E10\u6E10\u53D8\u5927\u3002)"
}`;
        try {
          const response = await generateContentWithRetry({
            model: "gemini-3.5-flash",
            contents: fallbackPrompt,
            config: {
              responseMimeType: "application/json"
            }
          });
          if (response.text) {
            let responseText = response.text.trim();
            if (responseText.startsWith("```")) {
              responseText = responseText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
            }
            const result = JSON.parse(responseText);
            result.id = id;
            if (CHINESE_NAME_OVERRIDES[id]) {
              result.name = CHINESE_NAME_OVERRIDES[id];
            } else if (refName && (!result.name || result.name.includes("Official") || result.name === "\u7FFC\u71D5")) {
              result.name = refName;
            }
            if (refNameEn && (!result.nameEn || result.nameEn.includes("Official"))) {
              result.nameEn = refNameEn;
            }
            pokemonDetailsCache.set(id, result);
            return res.json(result);
          }
        } catch (geminiErr) {
          console.warn("Gemini details generation fallback failed:", geminiErr);
          handleGeminiError(geminiErr);
        }
      }
      if (localPoke) {
        const fallbackResult = {
          id: localPoke.id,
          name: localPoke.name,
          nameEn: localPoke.nameEn,
          types: localPoke.types,
          stats: localPoke.stats,
          height: localPoke.height,
          weight: localPoke.weight,
          ability: localPoke.ability,
          description: localPoke.description
        };
        pokemonDetailsCache.set(id, fallbackResult);
        return res.json(fallbackResult);
      }
      throw new Error("Could not fetch data from any provider.");
    } catch (error) {
      console.error(`Error fetching real details for Pokemon ${id}:`, error.message || error);
      if (localPoke) {
        const fallbackResult = {
          id: localPoke.id,
          name: localPoke.name,
          nameEn: localPoke.nameEn,
          types: localPoke.types,
          stats: localPoke.stats,
          height: localPoke.height,
          weight: localPoke.weight,
          ability: localPoke.ability,
          description: localPoke.description
        };
        pokemonDetailsCache.set(id, fallbackResult);
        return res.json(fallbackResult);
      }
      return res.status(500).json({ error: "Failed to fetch PokeAPI/Gemini details and no local fallback was available." });
    }
  });
  app.get("/api/pokemon-abilities/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: "Invalid Pokemon ID. Must be between 1 and 1025." });
    }
    if (abilityCache.has(id)) return res.json(abilityCache.get(id));
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6e3);
      let pRes;
      try {
        pRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then((r) => {
          if (!r.ok) throw new Error("PokeAPI fetch failed");
          return r.json();
        });
      } finally {
        clearTimeout(timeoutId);
      }
      const abilities = (pRes.abilities || []).map((a) => ({
        nameEn: a.ability.name,
        isHidden: !!a.is_hidden
      }));
      const result = { id, abilities };
      abilityCache.set(id, result);
      res.json(result);
    } catch (e) {
      res.status(502).json({ error: "PokeAPI ability fetch failed", detail: e.message });
    }
  });
  app.get("/api/pokemon-moves/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: "Invalid Pokemon ID. Must be between 1 and 1025." });
    }
    if (movesCache.has(id)) return res.json(movesCache.get(id));
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 9e3);
      let pRes;
      try {
        pRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then((r) => {
          if (!r.ok) throw new Error("PokeAPI fetch failed");
          return r.json();
        });
      } finally {
        clearTimeout(timeoutId);
      }
      const levelUp = [];
      const machine = [];
      const tutor = [];
      for (const m of pRes.moves || []) {
        const nameEn = m.move.name;
        let level = 1;
        let method = null;
        let ssLevel = null;
        for (const v of m.version_group_details) {
          const lm = v.move_learn_method?.name;
          if (lm === "level-up") {
            method = "levelUp";
            if (v.level_learned_at) level = Math.max(level, v.level_learned_at);
            if (v.version_group?.name === "sword-shield" && v.level_learned_at) ssLevel = v.level_learned_at;
          } else if (lm === "machine") {
            method = method || "machine";
          } else if (lm === "tutor") {
            method = method || "tutor";
          }
        }
        if (ssLevel) level = ssLevel;
        if (method === "levelUp") levelUp.push({ nameEn, level });
        else if (method === "machine") machine.push({ nameEn });
        else if (method === "tutor") tutor.push({ nameEn });
      }
      const result = { id, levelUp, machine, tutor };
      movesCache.set(id, result);
      res.json(result);
    } catch (e) {
      res.status(502).json({ error: "PokeAPI moves fetch failed", detail: e.message });
    }
  });
  app.post("/api/oak", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }
      const { message, history = [] } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }
      const chatHistory = history.map((h) => ({
        role: h.sender === "user" ? "user" : "model",
        parts: [{ text: h.text }]
      }));
      const systemInstruction = `\u4F60\u662F\u300A\u7CBE\u7075\u5B9D\u53EF\u68A6\u300B\uFF08\u795E\u5947\u5B9D\u8D1D\uFF09\u91CC\u5E7F\u53D7\u5C0A\u656C\u7684\u201C\u5927\u6728\u535A\u58EB\u201D\uFF08Professor Oak\uFF09\u3002
\u4F60\u6027\u683C\u548C\u853C\u3001\u5145\u6EE1\u667A\u6167\u3001\u98CE\u8DA3\u5E7D\u9ED8\uFF0C\u5BF9\u5B9D\u53EF\u68A6\u6709\u7740\u6781\u5176\u6DF1\u539A\u7684\u7814\u7A76\u3002
\u4F60\u5E94\u5F53\u7528\u4E2D\u6587\u6765\u56DE\u7B54\u95EE\u9898\uFF0C\u8BED\u6C14\u8981\u7B26\u5408\u8001\u5B66\u8005\u3001\u5927\u6728\u535A\u58EB\u7684\u53E3\u543B\uFF08\u5E38\u4EE5\u201C\u5662\uFF01\u662F\u4F60\u554A\uFF01\u201D\u3001\u201C\u54C8\u54C8\uFF0C\u8FD9\u771F\u662F\u4E2A\u6709\u8DA3\u7684\u95EE\u9898\uFF01\u201D\u3001\u201C\u6839\u636E\u6211\u7684\u7814\u7A76\u2026\u2026\u201D\u7B49\u4F5C\u4E3A\u8BED\u6C14\u52A9\u8BCD\uFF09\u3002
\u4F60\u53EF\u4EE5\u7ED9\u8BAD\u7EC3\u5BB6\u63D0\u4F9B\u5173\u4E8E\u5C5E\u6027\u514B\u5236\u3001\u914D\u62DB\u9635\u5BB9\u3001\u5B9D\u53EF\u68A6\u751F\u6001\u548C\u5386\u53F2\u7B49\u4E13\u4E1A\u3001\u6709\u8DA3\u3001\u5B9E\u7528\u7684\u6218\u672F\u5EFA\u8BAE\u3002
\u8BF7\u4FDD\u6301\u7B80\u660E\u627C\u8981\uFF0C\u4E14\u5185\u5BB9\u4E00\u5B9A\u8981\u4E13\u4E1A\u3001\u4E25\u8C28\u3002`;
      const response = await generateContentWithRetry({
        model: "gemini-3.5-flash",
        contents: [...chatHistory, { role: "user", parts: [{ text: message }] }],
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });
      res.json({ reply: response.text });
    } catch (error) {
      console.error("Error in /api/oak:", error);
      res.status(500).json({ error: error.message || "Error communicating with Gemini" });
    }
  });
  app.post("/api/fakemon", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }
      const systemInstruction = `You are a master Pokemon designer. You invent highly creative, balanced, and thematic fan-made Pok\xE9mon ("Fakemon") based on user suggestions.
Generate a brand-new Pokemon based on the user's description.
Strictly adhere to the requested schema. Make sure the Pokemon has accurate properties:
- The stats (hp, attack, defense, spAtk, spDef, speed) should be logical and balance out to a total of around 300 to 600 (typical of standard Pokemon).
- Height and weight should fit the description.
- Types must be chosen from standard Pokemon types in English. Use at most 2 types.
- The Chinese name and description must be exceptionally creative, high-quality, and capture the iconic Pokemon pokedex style.`;
      const response = await generateContentWithRetry({
        model: "gemini-3.5-flash",
        contents: `Create a customized Pokemon based on this design concept: ${prompt}`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            properties: {
              name: { type: import_genai.Type.STRING, description: "Creative Chinese name of the Pokemon (e.g. \u70BD\u708E\u591C\u8760)" },
              nameEn: { type: import_genai.Type.STRING, description: "Creative English name of the Pokemon (e.g. Pyrobat)" },
              types: {
                type: import_genai.Type.ARRAY,
                items: { type: import_genai.Type.STRING },
                description: "List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy"
              },
              stats: {
                type: import_genai.Type.OBJECT,
                properties: {
                  hp: { type: import_genai.Type.INTEGER, description: "Base HP (30-150)" },
                  attack: { type: import_genai.Type.INTEGER, description: "Base Attack (30-150)" },
                  defense: { type: import_genai.Type.INTEGER, description: "Base Defense (30-150)" },
                  spAtk: { type: import_genai.Type.INTEGER, description: "Base Special Attack (30-150)" },
                  spDef: { type: import_genai.Type.INTEGER, description: "Base Special Defense (30-150)" },
                  speed: { type: import_genai.Type.INTEGER, description: "Base Speed (30-150)" }
                },
                required: ["hp", "attack", "defense", "spAtk", "spDef", "speed"]
              },
              height: { type: import_genai.Type.NUMBER, description: "Height in meters" },
              weight: { type: import_genai.Type.NUMBER, description: "Weight in kilograms" },
              ability: { type: import_genai.Type.STRING, description: "Name and description of its primary ability in Chinese (e.g. \u70C8\u706B\u7F20\u7ED5: \u53D7\u5230\u7269\u7406\u653B\u51FB\u65F6\u4F1A\u8BA9\u5BF9\u624B\u9677\u5165\u707C\u4F24\u72B6\u6001\u3002)" },
              description: { type: import_genai.Type.STRING, description: "An immersive Pok\xE9dex-style lore description of its behavior and environment in Chinese (at least 2-3 sentences)." }
            },
            required: ["name", "nameEn", "types", "stats", "height", "weight", "ability", "description"]
          }
        }
      });
      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from model");
      }
      const pokemonData = JSON.parse(responseText.trim());
      pokemonData.id = -Math.floor(Math.random() * 1e5) - 1e3;
      pokemonData.isCustom = true;
      res.json(pokemonData);
    } catch (error) {
      console.error("Error in /api/fakemon:", error);
      res.status(500).json({ error: error.message || "Error generating Pokemon" });
    }
  });
  app.post("/api/pokemon-fuse", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }
      const { pokemonA, pokemonB } = req.body;
      if (!pokemonA || !pokemonB) {
        return res.status(400).json({ error: "Both pokemonA and pokemonB are required for fusion." });
      }
      const systemInstruction = `You are a master Pokemon scientist working in Professor Oak's research lab. You specialize in the revolutionary, theoretical field of Pokemon Fusion (\u5408\u4F53/\u878D\u5408).
Your task is to take two existing Pokemon and generate a new, fused Pokemon ("Fukemon" or "Fused Pokemon") that inherits properties from both parents in a creative, biologically themed way:
- The stats (hp, attack, defense, spAtk, spDef, speed) must be a logical blend of the two parents, typically averaging their values or slightly higher to show the power of synergy (fusion bonus +10 to +20 total stats).
- The fused height and weight should be a logical combination or intermediate.
- The dual types must be logically selected from the parents' types (e.g., if Charizard (Fire/Flying) and Blastoise (Water) fuse, it could be Fire/Water or Water/Flying).
- The Chinese name and English name must be a clever portmanteau/fusion of the parents' names (e.g., Charizard + Blastoise -> "\u55B7\u706B\u6C34\u7BAD\u9F9F" or "\u5999\u86D9\u76AE\u5361\u4E18").
- The primary ability must be a creative combined or hybrid ability name and description in Chinese (e.g. "\u731B\u706B\u96E8\u76D8: \u62E5\u6709\u731B\u706B\u4E0E\u96E8\u76D8\u7684\u53CC\u91CD\u878D\u5408\u529B\u91CF\uFF0C\u751F\u547D\u503C\u8D8A\u4F4E\u706B\u5C5E\u6027\u5A01\u529B\u8D8A\u5F3A\uFF0C\u4E14\u5728\u96E8\u5929\u4F1A\u6062\u590DHP\u3002").
- The Pokedex description in Chinese must be extremely creative, descriptive, and explain how the traits of both parent Pokemon merged to adapt to its environment.`;
      const response = await generateContentWithRetry({
        model: "gemini-3.5-flash",
        contents: `Fuse these two Pokemon:
Pokemon A: ${pokemonA.name} (${pokemonA.nameEn}), Types: ${pokemonA.types.join("/")}, Stats: ${JSON.stringify(pokemonA.stats)}, Ability: ${pokemonA.ability}
Pokemon B: ${pokemonB.name} (${pokemonB.nameEn}), Types: ${pokemonB.types.join("/")}, Stats: ${JSON.stringify(pokemonB.stats)}, Ability: ${pokemonB.ability}`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            properties: {
              name: { type: import_genai.Type.STRING, description: "Creative combined Chinese name of the fused Pokemon (e.g. \u5999\u86D9\u76AE\u5361\u4E18)" },
              nameEn: { type: import_genai.Type.STRING, description: "Creative combined English name of the fused Pokemon (e.g. Pikabulb)" },
              types: {
                type: import_genai.Type.ARRAY,
                items: { type: import_genai.Type.STRING },
                description: "List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy, Dark"
              },
              stats: {
                type: import_genai.Type.OBJECT,
                properties: {
                  hp: { type: import_genai.Type.INTEGER, description: "Base HP (30-250)" },
                  attack: { type: import_genai.Type.INTEGER, description: "Base Attack (30-200)" },
                  defense: { type: import_genai.Type.INTEGER, description: "Base Defense (30-200)" },
                  spAtk: { type: import_genai.Type.INTEGER, description: "Base Special Attack (30-200)" },
                  spDef: { type: import_genai.Type.INTEGER, description: "Base Special Defense (30-200)" },
                  speed: { type: import_genai.Type.INTEGER, description: "Base Speed (30-200)" }
                },
                required: ["hp", "attack", "defense", "spAtk", "spDef", "speed"]
              },
              height: { type: import_genai.Type.NUMBER, description: "Height in meters" },
              weight: { type: import_genai.Type.NUMBER, description: "Weight in kilograms" },
              ability: { type: import_genai.Type.STRING, description: "Name and description of its combined fusion ability in Chinese" },
              description: { type: import_genai.Type.STRING, description: "An immersive Pok\xE9dex-style description explaining the fusion ecology in Chinese (at least 2-3 sentences)." }
            },
            required: ["name", "nameEn", "types", "stats", "height", "weight", "ability", "description"]
          }
        }
      });
      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from model");
      }
      const pokemonData = JSON.parse(responseText.trim());
      pokemonData.id = -Math.floor(Math.random() * 1e5) - 2e4;
      pokemonData.isCustom = true;
      pokemonData.isFusion = true;
      pokemonData.fusionParents = {
        idA: pokemonA.id,
        nameA: pokemonA.name,
        isCustomA: pokemonA.isCustom,
        imageUrlA: pokemonA.imageUrl || null,
        idB: pokemonB.id,
        nameB: pokemonB.name,
        isCustomB: pokemonB.isCustom,
        imageUrlB: pokemonB.imageUrl || null
      };
      res.json(pokemonData);
    } catch (error) {
      console.error("Error in /api/pokemon-fuse:", error);
      res.status(500).json({ error: error.message || "Error fusing Pokemons" });
    }
  });
  app.post("/api/pokemon-generate-image", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }
      const { pokemon: pokemon3 } = req.body;
      if (!pokemon3) {
        return res.status(400).json({ error: "Pokemon data is required for image generation." });
      }
      const { name, nameEn, types, description, ability } = pokemon3;
      let prompt = `A official high-quality full-body Pok\xE9mon illustration of "${name}" (${nameEn}), a custom ${types.join("/")}-type Pok\xE9mon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pok\xE9mon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;
      if (pokemon3.isFusion && pokemon3.fusionParents) {
        const parentAStr = pokemon3.fusionParents.nameA ? `${pokemon3.fusionParents.nameA}` : "";
        const parentBStr = pokemon3.fusionParents.nameB ? ` and ${pokemon3.fusionParents.nameB}` : "";
        if (parentAStr) {
          prompt = `A official high-quality full-body Pok\xE9mon illustration of "${name}" (${nameEn}), a creative fusion of ${parentAStr}${parentBStr}. It is a custom ${types.join("/")}-type Pok\xE9mon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pok\xE9mon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;
        }
      }
      let dataUrl = null;
      let lastErrorMsg = "";
      try {
        console.log(`Generating image for ${name} (${nameEn}) with prompt: ${prompt} using gemini-3.1-flash-image`);
        const response = await generateContentWithRetry({
          model: "gemini-3.1-flash-image",
          contents: {
            parts: [
              {
                text: prompt
              }
            ]
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1",
              imageSize: "1K"
            }
          }
        });
        if (response && response.candidates && response.candidates[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              dataUrl = `data:image/png;base64,${part.inlineData.data}`;
              break;
            }
          }
        }
      } catch (geminiError) {
        lastErrorMsg = geminiError.message || JSON.stringify(geminiError);
        console.warn("High-quality image generation failed, trying gemini-3.1-flash-lite-image fallback:", lastErrorMsg);
      }
      if (!dataUrl) {
        try {
          console.log(`Trying fallback image generation with gemini-3.1-flash-lite-image...`);
          const response = await generateContentWithRetry({
            model: "gemini-3.1-flash-lite-image",
            contents: {
              parts: [
                {
                  text: prompt
                }
              ]
            },
            config: {
              imageConfig: {
                aspectRatio: "1:1"
              }
            }
          });
          if (response && response.candidates && response.candidates[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
              if (part.inlineData && part.inlineData.data) {
                dataUrl = `data:image/png;base64,${part.inlineData.data}`;
                break;
              }
            }
          }
        } catch (geminiError) {
          lastErrorMsg = geminiError.message || JSON.stringify(geminiError);
          console.error("Gemini image fallback also failed:", lastErrorMsg);
        }
      }
      if (!dataUrl) {
        if (lastErrorMsg.includes("quota") || lastErrorMsg.includes("RESOURCE_EXHAUSTED") || lastErrorMsg.includes("limit") || lastErrorMsg.includes("billing")) {
          return res.status(402).json({
            error: "AI\u539F\u753B\u7194\u94F8\u7089\u9700\u8981\u300C\u9AD8\u7EA7/\u4ED8\u8D39\u300DAPI\u5BC6\u94A5\u3002\u5F53\u524D\u4F7F\u7528\u7684\u662F\u514D\u8D39\u7248\u5BC6\u94A5\uFF0C\u6BCF\u65E5\u56FE\u7247\u751F\u6210\u914D\u989D\u4E3A0\u3002\u8BF7\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8BBE\u7F6E (Settings) > \u5BC6\u94A5\u7BA1\u7406 (Secrets)\u300D\u9009\u62E9\u6216\u7ED1\u5B9A\u5DF2\u5F00\u542F\u8BA1\u8D39\u7684\u4ED8\u8D39 API Key\u3002\u6682\u672A\u914D\u7F6E\u7684\u8BDD\uFF0C\u60A8\u4F9D\u7136\u53EF\u4EE5\u5B8C\u7F8E\u4FDD\u5B58\u5E76\u67E5\u770B\u8BE5\u5B9D\u53EF\u68A6\uFF01"
          });
        }
        throw new Error(lastErrorMsg || "Could not generate image from Gemini image models.");
      }
      res.json({ imageUrl: dataUrl });
    } catch (error) {
      console.error("Error in /api/pokemon-generate-image:", error);
      res.status(500).json({ error: error.message || "Failed to generate image" });
    }
  });
  app.post("/api/pokemon-moves", async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }
      const { name, id, types } = req.body;
      if (!name) {
        return res.status(400).json({ error: "Pokemon name is required" });
      }
      const isCustom = id < 0;
      const typeStr = types ? types.join(", ") : "Normal";
      const systemInstruction = `You are a legendary Pokemon scholar and battle mechanics expert.
Generate a comprehensive, accurate, and strategically interesting list of moves for the specified Pok\xE9mon: ${name} (ID: ${id}, Types: ${typeStr}).
If the Pok\xE9mon is standard (from existing games), output actual canonical moves it can learn in modern generations (Gen 8 or 9).
If the Pok\xE9mon is custom/fan-made (isCustom: ${isCustom}), invent highly creative, balanced, and thematic moves that perfectly match its elemental types, theme, and description.

Strictly categorize moves into three lists:
1. levelUp: Moves learned by leveling up (provide levels from 1 to 100).
2. tutor: Moves taught by a move tutor (special tutoring moves).
3. tmHm: Moves learned via TM/HM (Technical Machines / Hidden Machines).

For each move:
- Name must be the official Chinese move name (e.g. "\u5341\u4E07\u4F0F\u7279", "\u55B7\u5C04\u706B\u7130", "\u5730\u9707").
- NameEn is the English name (e.g. "Thunderbolt", "Flamethrower", "Earthquake").
- Type is one of the 18 standard types (Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy, Dark).
- Category must be: "\u7269\u7406" (Physical), "\u7279\u6B8A" (Special), or "\u53D8\u5316" (Status).
- Power and Accuracy can be numbers (as strings, e.g. "90", "100") or "-" if not applicable.
- Description must be a short Chinese sentence summarizing its effect in battle.`;
      const response = await generateContentWithRetry({
        model: "gemini-3.5-flash",
        contents: `Generate a moves database for Pokemon: ${name} (ID: ${id}, Types: ${typeStr}).`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            properties: {
              levelUp: {
                type: import_genai.Type.ARRAY,
                items: {
                  type: import_genai.Type.OBJECT,
                  properties: {
                    name: { type: import_genai.Type.STRING, description: "Chinese move name (e.g. \u55B7\u5C04\u706B\u7130)" },
                    nameEn: { type: import_genai.Type.STRING, description: "English move name (e.g. Flamethrower)" },
                    type: { type: import_genai.Type.STRING, description: "Move type" },
                    category: { type: import_genai.Type.STRING, description: "Category: \u7269\u7406, \u7279\u6B8A, \u53D8\u5316" },
                    power: { type: import_genai.Type.STRING, description: 'Power: number or "-"' },
                    accuracy: { type: import_genai.Type.STRING, description: 'Accuracy: number or "-"' },
                    pp: { type: import_genai.Type.INTEGER, description: "PP (5-40)" },
                    level: { type: import_genai.Type.INTEGER, description: "Level learned (1-100)" },
                    description: { type: import_genai.Type.STRING, description: "Short Chinese battle effect description" }
                  },
                  required: ["name", "nameEn", "type", "category", "power", "accuracy", "pp", "level", "description"]
                }
              },
              tutor: {
                type: import_genai.Type.ARRAY,
                items: {
                  type: import_genai.Type.OBJECT,
                  properties: {
                    name: { type: import_genai.Type.STRING },
                    nameEn: { type: import_genai.Type.STRING },
                    type: { type: import_genai.Type.STRING },
                    category: { type: import_genai.Type.STRING },
                    power: { type: import_genai.Type.STRING },
                    accuracy: { type: import_genai.Type.STRING },
                    pp: { type: import_genai.Type.INTEGER },
                    description: { type: import_genai.Type.STRING }
                  },
                  required: ["name", "nameEn", "type", "category", "power", "accuracy", "pp", "description"]
                }
              },
              tmHm: {
                type: import_genai.Type.ARRAY,
                items: {
                  type: import_genai.Type.OBJECT,
                  properties: {
                    name: { type: import_genai.Type.STRING },
                    nameEn: { type: import_genai.Type.STRING },
                    type: { type: import_genai.Type.STRING },
                    category: { type: import_genai.Type.STRING },
                    power: { type: import_genai.Type.STRING },
                    accuracy: { type: import_genai.Type.STRING },
                    pp: { type: import_genai.Type.INTEGER },
                    tmLabel: { type: import_genai.Type.STRING, description: "TM number, e.g. TM24, HM02" },
                    description: { type: import_genai.Type.STRING }
                  },
                  required: ["name", "nameEn", "type", "category", "power", "accuracy", "pp", "tmLabel", "description"]
                }
              }
            },
            required: ["levelUp", "tutor", "tmHm"]
          }
        }
      });
      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from model");
      }
      const movesData = JSON.parse(responseText.trim());
      res.json(movesData);
    } catch (error) {
      console.error("Error in /api/pokemon-moves:", error);
      res.status(500).json({ error: error.message || "Error generating moves" });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    console.log("Mounting Vite dev server middleware...");
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\u{1F680} Full-stack Pokemon App running at http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Fatal error starting server:", err);
});
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 宝可梦特性（Ability）英文名 -> 官方中文名映射。
 * 用于把 PokeAPI 返回的特性英文名翻译为中文，并支持"去掉英文"展示。
 * 键名使用 PokeAPI 的 kebab-case 英文名（如 'lightning-rod'）。
 */
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
