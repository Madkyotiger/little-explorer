// 自动生成，别手改：python3 tools/build_sw.py
// 小小探索岛的本机副本。第一次打开后在后台把页面、图片、语音存到这台设备；
// 之后打开直接从本机读。网页更新时只下载内容变了的文件（按指纹比对）。
const V = 'b81e50c790';
const FILES = {
"index.html": "d8170d005f",
"data.js": "31e9739eeb",
"manifest.webmanifest": "af2b1c630d",
"favicon.ico": "23d4b2dc87",
"assets/bg-cork.webp": "75ae1bb19f",
"assets/bg-island-tall.webp": "6e984e60a9",
"assets/bg-island.webp": "c6b3b886cd",
"assets/bg-strata.webp": "3b70b1d987",
"assets/bg-water.webp": "0dd9b47230",
"assets/bg-wood.webp": "4348baa208",
"assets/cv-msb-p15.webp": "585f9d46b1",
"assets/cv-msb-p16.webp": "3d9dc02366",
"assets/cv-msb-p27.webp": "b44c628187",
"assets/cv-msb-p52.webp": "965cb56d54",
"assets/cv-oct-p1.webp": "9f402eb7b4",
"assets/cv-oct-p13.webp": "c9cf86b7e0",
"assets/cv-oct-p18.webp": "2689de493d",
"assets/cv-oct-p2.webp": "07c933abcb",
"assets/cv-oct-p3.webp": "354f15800c",
"assets/cv-oct-p6.webp": "a4ee2df639",
"assets/cv-pr-p1.webp": "a2996e7b66",
"assets/cv-pr-p2.webp": "3534629688",
"assets/cv-pr-p3.webp": "2d52e69969",
"assets/cv-pr-p4.webp": "a57e74636b",
"assets/cv-pr-p5.webp": "fe7ae2e373",
"assets/cv-pr-p6.webp": "4e6449b779",
"assets/cv-pr-p7.webp": "fabd408ebb",
"assets/cv-pr-p8.webp": "1096cbbe09",
"assets/cv-shh-p1.webp": "9a7339058e",
"assets/cv-shh-p10.webp": "bdaf8285e4",
"assets/cv-shh-p11.webp": "566cff1837",
"assets/cv-shh-p12.webp": "7964e4492b",
"assets/cv-shh-p13.webp": "6dbbb526ac",
"assets/cv-shh-p14.webp": "f4985a8c18",
"assets/cv-shh-p15.webp": "57e93d85ce",
"assets/cv-shh-p16.webp": "a136c100a4",
"assets/cv-shh-p17.webp": "9762afe196",
"assets/cv-shh-p18.webp": "1e18946dc7",
"assets/cv-shh-p19.webp": "bf2e02b4bc",
"assets/cv-shh-p2.webp": "4c7739d71e",
"assets/cv-shh-p20.webp": "758e6b1121",
"assets/cv-shh-p3.webp": "0226a9953b",
"assets/cv-shh-p4.webp": "484bf36521",
"assets/cv-shh-p5.webp": "b0970ff96e",
"assets/cv-shh-p6.webp": "03f8b16cba",
"assets/cv-shh-p7.webp": "2383b11125",
"assets/cv-shh-p8.webp": "a513f003bb",
"assets/cv-shh-p9.webp": "6c88296caf",
"assets/fredoka.woff2": "78003ecbb6",
"assets/guide.webp": "00c8e4a69e",
"assets/icon-180.png": "f9ef5349ac",
"assets/icon-192.png": "1c8f611be9",
"assets/icon-512.png": "a3e9cb137d",
"assets/kuaile.woff2": "b4b0dfb937",
"assets/obj-book.webp": "f6a7d0e82e",
"assets/obj-bottle.webp": "f78ea4e996",
"assets/obj-compass.webp": "310070916a",
"assets/obj-dino.webp": "7c63f77b0f",
"assets/obj-english.webp": "f0ce63adf3",
"assets/obj-lab.webp": "1892173bd5",
"assets/obj-myth.webp": "dedc001204",
"assets/obj-stage.webp": "c1cbf4aae8",
"assets/obj-swim.webp": "35a92653db",
"assets/obj-vet.webp": "e754f5d619",
"assets/obj-zoo.webp": "f10504215c",
"assets/place-dino.webp": "c967ad4927",
"assets/place-english.webp": "a78d68360e",
"assets/place-lab.webp": "eb6a4d857b",
"assets/place-myth.webp": "a2e1e0982a",
"assets/place-stage.webp": "f8f163fb74",
"assets/place-swim.webp": "9abf129a0a",
"assets/place-vet.webp": "fa9a1899f5",
"assets/place-zoo.webp": "2da8ea40f5",
"assets/prop-fern.webp": "6b9c08f4a4",
"assets/prop-fossil.webp": "d9adf56399",
"assets/prop-pencil.webp": "0049705237",
"assets/prop-teacup.webp": "61a4bba4cf",
"assets/pt-p01.webp": "23170fad4e",
"assets/pt-p02.webp": "6fc063f27c",
"assets/pt-p03.webp": "ac30b22c7b",
"assets/pt-p04.webp": "19c0aea36a",
"assets/pt-p05.webp": "619f549698",
"assets/pt-p06.webp": "b0e9f523c9",
"assets/pt-p07.webp": "c73b4b7994",
"assets/pt-p08.webp": "e767d5b28b",
"assets/pt-p09.webp": "100573d176",
"assets/pt-p10.webp": "f17871e0c7",
"assets/pt-p11.webp": "bb42a9ddb4",
"assets/pt-p12.webp": "8aac6af49d",
"assets/pt-p13.webp": "4c62837464",
"assets/pt-p14.webp": "77d425bc43",
"assets/pt-p15.webp": "ff36c12003",
"assets/pt-p16.webp": "64a5f99b98",
"assets/pt-p17.webp": "287ad8ab5c",
"assets/pt-p18.webp": "cb196b4920",
"assets/pt-p19.webp": "53bdc26dc2",
"assets/pt-p20.webp": "fd86fb11d9",
"assets/pt-p21.webp": "081d6c553a",
"assets/pt-p22.webp": "2d369b9cf2",
"assets/pt-p23.webp": "0871d5e696",
"assets/pt-p24.webp": "49f150bebd",
"assets/pt-p25.webp": "6a107ce7c3",
"assets/pt-p26.webp": "4ae5106fa3",
"assets/pt-p27.webp": "c8122f4007",
"assets/pt-p28.webp": "6c1d7262e9",
"assets/wenkai.woff2": "8afc8d5c02",
"audio/line-afterPatient.mp3": "77ac11fa96",
"audio/line-chest.mp3": "97452b29f1",
"audio/line-dayDone.mp3": "3ff9901f31",
"audio/line-dayShort.mp3": "89b27dd0c9",
"audio/line-endDone.mp3": "daa85aee8a",
"audio/line-guide0.mp3": "1f7a960bb7",
"audio/line-guide1.mp3": "ac08a9a43e",
"audio/line-guide2.mp3": "85a2adfec3",
"audio/line-guide3.mp3": "170a13f97a",
"audio/line-guide4.mp3": "9b4f3dd62c",
"audio/line-guide5.mp3": "0366dd64ed",
"audio/line-guide6.mp3": "efc1c48318",
"audio/line-guide7.mp3": "355e74e1ba",
"audio/line-guide8.mp3": "0e3f8943bc",
"audio/line-guide9.mp3": "eabdc5d465",
"audio/line-liked.mp3": "0893d758bf",
"audio/line-patientIntro.mp3": "84ea3207bc",
"audio/line-rest.mp3": "0b3cb583b0",
"audio/line-tooLong.mp3": "50487169c3",
"audio/line-tryDone.mp3": "561b226a3a",
"audio/line-wonder.mp3": "f2ef18fe72",
"audio/p-p01.mp3": "12587c3eb0",
"audio/p-p02.mp3": "b00f8bd42d",
"audio/p-p03.mp3": "6a358a9127",
"audio/p-p04.mp3": "768b3220ac",
"audio/p-p05.mp3": "6be8f18c18",
"audio/p-p06.mp3": "543dce33d0",
"audio/p-p07.mp3": "386e33b73e",
"audio/p-p08.mp3": "9d0fd085ef",
"audio/p-p09.mp3": "658bbf7726",
"audio/p-p10.mp3": "a1ea53d0a1",
"audio/p-p11.mp3": "27ec06c99e",
"audio/p-p12.mp3": "abd83b27df",
"audio/p-p13.mp3": "2c7d230697",
"audio/p-p14.mp3": "5e2fb441cd",
"audio/p-p15.mp3": "c86655a5e5",
"audio/p-p16.mp3": "95b25eb86c",
"audio/p-p17.mp3": "07ba9735c7",
"audio/p-p18.mp3": "82dd62b638",
"audio/p-p19.mp3": "b24acb0dda",
"audio/p-p20.mp3": "53831213e1",
"audio/p-p21.mp3": "233df353db",
"audio/p-p22.mp3": "7bc7239b21",
"audio/p-p23.mp3": "84cf5c249c",
"audio/p-p24.mp3": "cd7d779909",
"audio/p-p25.mp3": "ccac8e5b51",
"audio/p-p26.mp3": "ab6f705a7d",
"audio/p-p27.mp3": "ec0609b05d",
"audio/p-p28.mp3": "7040edf0b8",
"audio/place-dino.mp3": "f02ae1634e",
"audio/place-english.mp3": "5644c138d7",
"audio/place-lab.mp3": "bdc0cd3a70",
"audio/place-myth.mp3": "85c0afbaad",
"audio/place-stage.mp3": "1a4be52616",
"audio/place-swim.mp3": "8d480aa523",
"audio/place-vet.mp3": "9a78e690c8",
"audio/place-zoo.mp3": "b84cf50eb2",
"audio/t-BV11S411w7gH.mp3": "8916f15836",
"audio/t-BV11ZG1zWE4c.mp3": "87417e27bb",
"audio/t-BV128411M7Au.mp3": "87b63ac3fd",
"audio/t-BV12P4y1P77C.mp3": "009f58c938",
"audio/t-BV145411u7wH.mp3": "9681a9e463",
"audio/t-BV14A411i76r.mp3": "b96c03a76a",
"audio/t-BV14u411F7z8.mp3": "651d7ac6e9",
"audio/t-BV156q1BVEeu.mp3": "de39745e4d",
"audio/t-BV15hyrBJEbD.mp3": "7cb6ce4c9d",
"audio/t-BV17P411r72V.mp3": "b3e2b46a54",
"audio/t-BV17R4fesE8v.mp3": "e27d9f83ac",
"audio/t-BV17p4y1S7zG.mp3": "9311079614",
"audio/t-BV1884y15755-p1.mp3": "03485067ba",
"audio/t-BV1884y15755-p10.mp3": "0cf066843f",
"audio/t-BV1884y15755-p11.mp3": "404dc32ce5",
"audio/t-BV1884y15755-p12.mp3": "1d3c2e165c",
"audio/t-BV1884y15755-p13.mp3": "6d804a252c",
"audio/t-BV1884y15755-p14.mp3": "899d4ac141",
"audio/t-BV1884y15755-p15.mp3": "398e111388",
"audio/t-BV1884y15755-p16.mp3": "a9dedf6c32",
"audio/t-BV1884y15755-p17.mp3": "037e245db8",
"audio/t-BV1884y15755-p18.mp3": "7beb40f4de",
"audio/t-BV1884y15755-p19.mp3": "92b07202c0",
"audio/t-BV1884y15755-p2.mp3": "b22c4c2b75",
"audio/t-BV1884y15755-p20.mp3": "b4c9a66709",
"audio/t-BV1884y15755-p3.mp3": "d480f7579a",
"audio/t-BV1884y15755-p4.mp3": "8406396506",
"audio/t-BV1884y15755-p5.mp3": "edfc85df92",
"audio/t-BV1884y15755-p6.mp3": "531b026d61",
"audio/t-BV1884y15755-p7.mp3": "1b605b4aee",
"audio/t-BV1884y15755-p8.mp3": "b1ebf7f730",
"audio/t-BV1884y15755-p9.mp3": "3ed05fabbb",
"audio/t-BV1934y1Q7Pn.mp3": "66c81be77f",
"audio/t-BV1Ab411w7S3.mp3": "d5850cef89",
"audio/t-BV1B8411S7gA.mp3": "5636b777ad",
"audio/t-BV1BE411G7BG.mp3": "5e203751af",
"audio/t-BV1BE411W7rX.mp3": "b4c62618f7",
"audio/t-BV1BR4Y6ZEEX.mp3": "ee5aaf382f",
"audio/t-BV1BT4y1t7sz.mp3": "2fd2ee0fbe",
"audio/t-BV1Bj421Q7eB.mp3": "013205fa23",
"audio/t-BV1By4y1g7sB.mp3": "f48a72275a",
"audio/t-BV1C7411A77Y.mp3": "597f177138",
"audio/t-BV1Cfn4zJEyR.mp3": "5f49af2aee",
"audio/t-BV1FE411B7xi.mp3": "4dd73a35f5",
"audio/t-BV1GT4y1u7kC.mp3": "5416ea177f",
"audio/t-BV1HJ41117S8.mp3": "31adb6efff",
"audio/t-BV1HqJJztEUE.mp3": "bf872e9f29",
"audio/t-BV1Jp4y1o7Ym.mp3": "d83405d2a7",
"audio/t-BV1KRB9BfEob.mp3": "55fa84354a",
"audio/t-BV1L84y1g7G1.mp3": "71dc02f7f8",
"audio/t-BV1Ni421a7rs.mp3": "d204f959ed",
"audio/t-BV1NiJk67EbH.mp3": "e9c2fecaad",
"audio/t-BV1Np42127uz.mp3": "0039f47848",
"audio/t-BV1Pa4y1L76D.mp3": "ecfd08a7e4",
"audio/t-BV1QRPrzhE6N.mp3": "055b0a9a48",
"audio/t-BV1Ra411p7Tt.mp3": "3bd840c4f0",
"audio/t-BV1RsAAePEed.mp3": "f489e4afbb",
"audio/t-BV1S84y1y7YX.mp3": "ac7af4a08a",
"audio/t-BV1SW411w7Ng.mp3": "01ed9905c1",
"audio/t-BV1SY411Z77K.mp3": "b38bb10fc1",
"audio/t-BV1Sh41167ZU.mp3": "a4583e2385",
"audio/t-BV1Tt411S7zc.mp3": "babaf92bdc",
"audio/t-BV1UF41167JY.mp3": "fbf79421ff",
"audio/t-BV1UN411Y7Ji.mp3": "35a7920792",
"audio/t-BV1UZ4y1c7fZ.mp3": "f31cb1156b",
"audio/t-BV1VX4y1a76n.mp3": "aa24fee725",
"audio/t-BV1VZ4y1A7GM.mp3": "41f0a87c77",
"audio/t-BV1W54y1Z7z7.mp3": "a2404d9913",
"audio/t-BV1W6XnBcEiY.mp3": "8e9ad881df",
"audio/t-BV1XK4y1u7Ps.mp3": "8fc1545f8b",
"audio/t-BV1YogDzkEgb.mp3": "5743af4c35",
"audio/t-BV1Ys411C7dd.mp3": "4f5d6f360f",
"audio/t-BV1Za411w7EE.mp3": "18bb3c273f",
"audio/t-BV1aE41127cV.mp3": "c3c72a191a",
"audio/t-BV1au4m1w7Zn.mp3": "fa3e479fc9",
"audio/t-BV1bK411J7fJ.mp3": "ba253de457",
"audio/t-BV1bs421u7W1.mp3": "dd54a131b5",
"audio/t-BV1cJ411K7t9.mp3": "d913d8c54e",
"audio/t-BV1ch4y1D7Rj.mp3": "79fa4aeaf7",
"audio/t-BV1cyKUzuEdr.mp3": "5b0a37e8c4",
"audio/t-BV1dZ4y1B7Rj.mp3": "8d3c3c9a64",
"audio/t-BV1f7411Y71h.mp3": "b9875c9871",
"audio/t-BV1fx4y1A7xH.mp3": "9e1534a497",
"audio/t-BV1g34y1H7Vp.mp3": "fbc04c824a",
"audio/t-BV1gA41157k6.mp3": "9cfa731f71",
"audio/t-BV1gS4y1p7Fj.mp3": "f2574f0e89",
"audio/t-BV1gx411B7kJ-p15.mp3": "d146e9ef83",
"audio/t-BV1gx411B7kJ-p16.mp3": "439cfc4812",
"audio/t-BV1gx411B7kJ-p27.mp3": "d5df6d2a71",
"audio/t-BV1gx411B7kJ-p52.mp3": "ec31bec103",
"audio/t-BV1hT4y1T7b6.mp3": "70c253ef77",
"audio/t-BV1ho4y1u7oV.mp3": "614d6fce42",
"audio/t-BV1i24y1F7aQ.mp3": "4a2f076953",
"audio/t-BV1iz421X7Un.mp3": "91b3cd2b5b",
"audio/t-BV1jHjnz2EfP.mp3": "1d3d847142",
"audio/t-BV1k44y1R74e.mp3": "ff77454e52",
"audio/t-BV1km4y1n7nm.mp3": "86bd3d6b68",
"audio/t-BV1mJ411R7SV.mp3": "7bb856bafe",
"audio/t-BV1mp4y1q7Jm.mp3": "380b5ab087",
"audio/t-BV1nR4y1B7pM.mp3": "ddb4a6517e",
"audio/t-BV1nb4y1f7p6.mp3": "fef8fa46f6",
"audio/t-BV1nuFVz9EYN.mp3": "4e592f494d",
"audio/t-BV1pV41167YR.mp3": "0e29bc8380",
"audio/t-BV1qLwPeKERK.mp3": "1621372ab6",
"audio/t-BV1qe411s7Ee.mp3": "b1eb139c78",
"audio/t-BV1qp4y1U7yM.mp3": "5ed6c397e1",
"audio/t-BV1qtkRYhEvx-p1.mp3": "29b226bc35",
"audio/t-BV1qtkRYhEvx-p2.mp3": "0eea0710b0",
"audio/t-BV1qtkRYhEvx-p3.mp3": "0ad1e25dde",
"audio/t-BV1qtkRYhEvx-p4.mp3": "efa1b9e504",
"audio/t-BV1qtkRYhEvx-p5.mp3": "b9fe238489",
"audio/t-BV1qtkRYhEvx-p6.mp3": "aff5376438",
"audio/t-BV1qtkRYhEvx-p7.mp3": "cb428d3c01",
"audio/t-BV1qtkRYhEvx-p8.mp3": "2e4e730ea6",
"audio/t-BV1rJhizPE8z-p1.mp3": "c2a0e6995f",
"audio/t-BV1rJhizPE8z-p13.mp3": "481d0db278",
"audio/t-BV1rJhizPE8z-p18.mp3": "3a3bf22c0f",
"audio/t-BV1rJhizPE8z-p2.mp3": "935d80fdae",
"audio/t-BV1rJhizPE8z-p3.mp3": "abb5a30c3d",
"audio/t-BV1rJhizPE8z-p6.mp3": "129035d753",
"audio/t-BV1rsoLYcE3R.mp3": "ed3465e8d4",
"audio/t-BV1sA41147FE.mp3": "b4f955956a",
"audio/t-BV1sD4y1N7b6.mp3": "0f2417be93",
"audio/t-BV1ss41127Xi.mp3": "8f0d8af0db",
"audio/t-BV1t8zxYdEe2.mp3": "a1b498b513",
"audio/t-BV1uT4y1u7cV.mp3": "7fbf12ab2c",
"audio/t-BV1uW4y1h77q.mp3": "176b119ad5",
"audio/t-BV1vH516dEVD.mp3": "43812dce0c",
"audio/t-BV1yDD4YnEqV.mp3": "fd2b8233d1",
"audio/t-BV1yJ411j7vA.mp3": "ecf5cd1bba",
"audio/t-ep770492.mp3": "e59c187a0f",
"audio/try-dino-0.mp3": "1305976387",
"audio/try-dino-1.mp3": "09f0d8991d",
"audio/try-dino-2.mp3": "42ead4ca68",
"audio/try-english-0.mp3": "275690a91e",
"audio/try-english-1.mp3": "8fd34d1cd3",
"audio/try-english-2.mp3": "ea24997a1a",
"audio/try-lab-0.mp3": "4e26e0d23b",
"audio/try-lab-1.mp3": "b77effcc23",
"audio/try-lab-2.mp3": "363bf41a0c",
"audio/try-myth-0.mp3": "0b9d5d322b",
"audio/try-myth-1.mp3": "630eb4707a",
"audio/try-myth-2.mp3": "0878ef5efe",
"audio/try-stage-0.mp3": "68c2ef4537",
"audio/try-stage-1.mp3": "ebe318d908",
"audio/try-stage-2.mp3": "8221e4a06f",
"audio/try-swim-0.mp3": "b584e6fefb",
"audio/try-swim-1.mp3": "c873165ec7",
"audio/try-swim-2.mp3": "91282f23d5",
"audio/try-vet-0.mp3": "8a69360c8f",
"audio/try-vet-1.mp3": "9930904e05",
"audio/try-vet-2.mp3": "d430a80305",
"audio/try-zoo-0.mp3": "0fcabcea6d",
"audio/try-zoo-1.mp3": "1a523db779",
"audio/try-zoo-2.mp3": "a1b2617f7c"
};
const CACHE = 'island-' + V;
const SCOPE = new URL(self.registration.scope);
const key = p => new URL(p + '?h=' + FILES[p], SCOPE).href;

const CORE = ['index.html', 'data.js', 'manifest.webmanifest', 'favicon.ico'];
let warming = null;

async function oldCaches() {
  const names = (await caches.keys()).filter(k => k.startsWith('island-') && k !== CACHE);
  return Promise.all(names.map(n => caches.open(n)));
}

async function fetchAndStore(c, olds, p) {
  const k = key(p);
  if (await c.match(k)) return;
  for (const o of olds) {
    const r = await o.match(k);
    if (r) { await c.put(k, r.clone()); return; }
  }
  let last;
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(k, {cache: 'no-cache'});
      if (!r.ok) throw new Error(p + ' ' + r.status);
      await c.put(k, r.clone());
      return;
    } catch (err) { last = err; }
  }
  throw last;
}

async function runBatch(list, concurrency) {
  const c = await caches.open(CACHE);
  const olds = await oldCaches();
  const todo = list.slice();
  let failed = 0;
  async function worker() {
    while (todo.length) {
      const p = todo.shift();
      try { await fetchAndStore(c, olds, p); } catch { failed++; }
    }
  }
  await Promise.all(Array.from({length: concurrency}, worker));
  return failed;
}

function warmAll() {
  if (warming) return warming;
  warming = (async () => {
    try {
      const failed = await runBatch(Object.keys(FILES), 6);
      if (failed === 0) {
        for (const k of await caches.keys()) {
          if (k.startsWith('island-') && k !== CACHE) await caches.delete(k);
        }
      }
    } finally { warming = null; }
  })();
  return warming;
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    // 仅阻塞安装 4 个核心壳文件（约 330 KB），1 秒内即可激活新版；图片和语音随后在后台补齐并支持按需缓存
    const failed = await runBatch(CORE.filter(p => FILES[p]), 4);
    if (failed) throw new Error(failed + ' core files failed');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const names = (await caches.keys()).filter(k => k.startsWith('island-') && k !== CACHE);
    // 最多保留 1 份旧副本供后台迁移未改动的文件，避免堆积
    for (let i = 0; i < names.length - 1; i++) await caches.delete(names[i]);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'warm') e.waitUntil(warmAll());
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== SCOPE.origin || !u.pathname.startsWith(SCOPE.pathname)) return;
  let p = decodeURIComponent(u.pathname.slice(SCOPE.pathname.length));
  if (p === '') p = 'index.html';
  if (!FILES[p]) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const k = key(p);
    let r = await c.match(k);
    if (!r) {
      for (const o of await oldCaches()) {
        r = await o.match(k);
        if (r) { c.put(k, r.clone()).catch(() => {}); break; }
      }
    }
    if (!r) {
      // 直接拉取带指纹的完整 200 响应再写入缓存，避免 Safari Range 请求返回 206 导致无法缓存
      const net = await fetch(k, {cache: 'no-cache'});
      if (!net.ok) return net;
      r = net.clone();
      c.put(k, net).catch(() => {});
    }
    const range = e.request.headers.get('range');
    if (!range) return r;
    // Safari 放音频会带 Range 请求，必须回 206，否则声音放不出来
    const buf = await r.arrayBuffer(), size = buf.byteLength;
    const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    let start = m[1] ? +m[1] : Math.max(0, size - (+m[2] || size));
    let end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    return new Response(buf.slice(start, end + 1), {status: 206, headers: {
      'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes'}});
  })());
});
