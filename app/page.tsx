"use client";

import { useState } from "react";

interface Scene {
  text: string;
  choices: { label: string; next: string }[];
}

const scenes: Record<string, Scene> = {
  start: {
    text: "你醒来发现自己站在一片迷雾森林的入口。远处传来狼嚎声，脚边有一条通往森林深处的小路，左边则是一条蜿蜒的河流。你决定……",
    choices: [
      { label: "走进迷雾森林", next: "forest" },
      { label: "沿着河流走", next: "river" },
    ],
  },
  forest: {
    text: "你小心翼翼地走进森林。雾气越来越浓，突然你看到前方有一座破旧的小木屋，门半开着，里面似乎有微弱的光。同时，你注意到路边有一把生锈的剑。",
    choices: [
      { label: "推门进入木屋", next: "cabin" },
      { label: "捡起锈剑继续深入", next: "sword" },
      { label: "转身回去", next: "start" },
    ],
  },
  river: {
    text: "你沿着河岸走了一会儿，发现河面上漂浮着一条小船，船上有把船桨。对岸似乎有一座发光的城堡。水流看起来有些湍急。",
    choices: [
      { label: "划船去对岸的城堡", next: "castle_boat" },
      { label: "继续沿河岸走", next: "river_walk" },
      { label: "回到森林入口", next: "start" },
    ],
  },
  cabin: {
    text: "你推开门，木屋里坐着一位白发老人。他抬起头，露出神秘的微笑：'旅人，你终于来了。我可以回答你一个问题——但要付出代价。'",
    choices: [
      { label: "问：如何离开这个地方？", next: "ask_leave" },
      { label: "问：你是谁？", next: "ask_who" },
      { label: "悄悄退出木屋", next: "forest" },
    ],
  },
  sword: {
    text: "你捡起锈剑，感觉它在手中微微发烫。继续往前走，你遇到了一只巨大的灰色狼！它低吼着挡住了去路。",
    choices: [
      { label: "举剑战斗！", next: "fight" },
      { label: "慢慢后退", next: "forest" },
    ],
  },
  castle_boat: {
    text: "你奋力划向对岸。途中水流突然变急！你拼尽全力，终于到达了城堡脚下。城堡大门敞开着，里面金碧辉煌，一位穿着华丽的女王向你走来：'勇敢的旅人，欢迎来到永恒之城。你愿意留在这里吗？'",
    choices: [
      { label: "接受邀请，留在永恒之城", next: "ending_castle" },
      { label: "婉拒，继续寻找回家的路", next: "ending_refuse" },
    ],
  },
  river_walk: {
    text: "你继续沿河前行，走了很久终于看到了一座石桥。桥的另一端是一个宁静的小村庄，炊烟袅袅。一个农夫向你招手：'嘿！快来暖和暖和！'",
    choices: [
      { label: "走向村庄", next: "ending_village" },
    ],
  },
  ask_leave: {
    text: "老人叹了口气：'离开的方法只有一个——找到河对岸的永恒之城，那里的女王可以送你回去。但到达那里的代价是……你会忘记这里发生的一切。' 你陷入了沉思。",
    choices: [
      { label: "接受代价，前往城堡", next: "castle_boat" },
      { label: "不愿意遗忘，继续在森林中探索", next: "sword" },
    ],
  },
  ask_who: {
    text: "老人笑了笑：'我是这片迷雾的守护者。每个迷失在这里的人，最终都要做出选择——留下或离开。而你，看起来是个特别的旅人。' 他递给你一把闪亮的钥匙。",
    choices: [
      { label: "接过钥匙，感谢老人", next: "ending_key" },
      { label: "不接钥匙，离开木屋", next: "forest" },
    ],
  },
  fight: {
    text: "你举起锈剑，剑身突然发出耀眼的光芒！灰狼被光芒震退，低头臣服。光芒消散后，剑变成了一枚闪亮的徽章。灰狼转身带你走出森林，来到一片阳光明媚的草原。你自由了！",
    choices: [
      { label: "重新开始冒险", next: "start" },
    ],
  },
  ending_castle: {
    text: "你微笑着点了点头。女王拉起你的手，带你走进城堡。从此，你在永恒之城过上了幸福的生活。虽然偶尔会想起那片迷雾森林，但你再也无法离开了……\n\n🏰 结局：永恒的居民",
    choices: [
      { label: "重新开始", next: "start" },
    ],
  },
  ending_refuse: {
    text: "女王看起来有些失望，但尊重了你的选择。她挥手打开了一道光门。你走进去，发现自己回到了出发的地方——迷雾森林的入口。但这一次，迷雾已经散去，你看到了回家的路。\n\n🏠 结局：回家",
    choices: [
      { label: "重新开始", next: "start" },
    ],
  },
  ending_village: {
    text: "你走进村庄，村民们热情地欢迎了你。温暖的壁炉、香喷喷的食物、友善的笑脸……你决定在这里住下来，开始新的生活。也许这就最好的结局。\n\n🌾 结局：新的开始",
    choices: [
      { label: "重新开始", next: "start" },
    ],
  },
  ending_key: {
    text: "你接过钥匙的瞬间，木屋消失了。你站在一扇巨大的石门前，钥匙孔发出微光。你插入钥匙，石门缓缓打开——门外是你日思夜想的家。你终于回来了。\n\n🗝️ 结局：归途（最佳结局）",
    choices: [
      { label: "重新开始", next: "start" },
    ],
  },
};

export default function Home() {
  const [currentScene, setCurrentScene] = useState("start");
  const [history, setHistory] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  const scene = scenes[currentScene];

  const handleChoice = (next: string) => {
    setHistory((prev) => [...prev, currentScene]);
    setIsTyping(true);
    setDisplayedText("");
    setCurrentScene(next);

    const fullText = scenes[next].text;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 30);
  };

  const handleRestart = () => {
    setCurrentScene("start");
    setHistory([]);
    setDisplayedText(scene.text);
    setIsTyping(false);
  };

  const isEnding = scene.choices.length === 1 && scene.choices[0].next === "start" && currentScene !== "start";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-2 text-amber-400">
          迷雾森林
        </h1>
        <p className="text-center text-gray-400 mb-8">一个文字冒险小游戏</p>

        <div className="bg-gray-800/80 backdrop-blur rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="min-h-[200px] mb-8">
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {isTyping ? displayedText : (displayedText || scene.text)}
                {isTyping && <span className="animate-pulse text-amber-400">|</span>}
              </p>
            </div>

            <div className="space-y-3">
              {scene.choices.map((choice) => (
                <button
                  key={choice.next + choice.label}
                  onClick={() =>
                    choice.next === "start" && currentScene !== "start"
                      ? handleRestart()
                      : handleChoice(choice.next)
                  }
                  disabled={isTyping}
                  className="w-full text-left px-5 py-3.5 rounded-xl border border-gray-600 bg-gray-700/50 hover:bg-amber-900/40 hover:border-amber-600/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-amber-400 mr-2">▸</span>
                  {choice.label}
                </button>
              ))}
            </div>
          </div>

          {isEnding && (
            <div className="bg-gray-900/50 px-6 sm:px-8 py-4 border-t border-gray-700">
              <p className="text-sm text-gray-400 text-center">
                感谢游玩！点击上方按钮重新开始冒险
              </p>
            </div>
          )}
        </div>

        {history.length > 0 && (
          <p className="text-center text-gray-500 text-sm mt-6">
            已探索 {history.length} 个场景
          </p>
        )}
      </div>
    </div>
  );
}
