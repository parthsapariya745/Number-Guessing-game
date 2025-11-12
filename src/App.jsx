import { useState } from "react";

const App = () => {
  const [userNumber, setUserNumber] = useState("")
  const [randomNumber, setRandomNumber] = useState("")
  const [isMatch, setIsMatch] = useState(false)
  let [progressBar, setProgressBar] = useState(0)

  let handleGuessNumber = (e) => {
    e.preventDefault()

    if (userNumber !== "") {
      const randomVal = Math.ceil(Math.random() * 10) 
      setRandomNumber(randomVal)
      setIsMatch(true)

      const userNum = Number(userNumber)

      if (
        (userNum % 2 === 0 && randomVal % 2 === 0) ||
        (userNum % 2 !== 0 && randomVal % 2 !== 0)
      ) {
        alert("Your Number is Successfully Match")

        if (progressBar < 100) progressBar += 10
      }
      else {
        alert("Your Number is not Match")

        if (progressBar > 0) progressBar -= 10
      }

      if (progressBar === 100) {
        alert("🎉 Congratulations! You've completed the game!")
        progressBar -= 100
      }

      setProgressBar(progressBar)

      setUserNumber("")
    } else {
      alert("Please Enter your number")
    }
  };

  let realTime = new Date()
  let hours = realTime.getHours()
  let minutes = realTime.getMinutes()

  return (
    <div className="h-full bg-[#0a0a0a] font-sans">
      <main class="min-h-screen flex items-center justify-center p-4">
        <section aria-label="Phone UI Showcase" class="relative">
          <div class="absolute -left-2 top-20 z-10 flex flex-col gap-2">
            <div class="h-8 w-1 rounded-full bg-neutral-700"></div>
            <div class="h-8 w-1 rounded-full bg-neutral-700"></div>
          </div>
          <div class="absolute -right-2 top-28 z-10">
            <div class="h-16 w-1 rounded-full bg-neutral-700"></div>
          </div>

          {/* Phone Frame  */}
          <div
            class="relative w-[300px] max-w-[90vw] aspect-[9/19.5] rounded-[2rem] border border-neutral-800 bg-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden"
            role="region"
            aria-label="Phone screen"
          >
            {/* Notch  */}
            <div class="ppointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2">
              <div class="h-5 w-32 rounded-b-2xl bg-neutral-950"></div>
            </div>

            {/* Status Bar  */}
            <div class="relative z-10 px-4 pt-4">
              <div class="flex items-center justify-between text-[11px] text-neutral-400">
                <span class="font-medium">{hours}:{minutes}</span>
                <div class="flex items-center gap-1.5">
                  <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
                  <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
                  <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
                  <span class="ml-1 h-3 w-5 rounded-sm bg-neutral-400"></span>
                </div>
              </div>
            </div>

            {/* App Header  */}
            <header class="relative z-10 px-4 pt-7 pb-3">
              <h1 class="text-pretty text-base font-semibold text-emerald-400">
                Number Guessing Game
              </h1>
              <p class="text-xs text-neutral-400">Odd/Even guessing</p>
            </header>

            <form class="px-4 pb-4" action="">
              <input
                type="number"
                onChange={(e) => setUserNumber(e.target.value)}
                value={userNumber}
                placeholder="Enter your ODD or EVEN number"
                class="w-full mt-2 rounded-lg bg-neutral-800/70 text-neutral-100 placeholder:text-neutral-500 border border-neutral-700 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
              <button
                onClick={handleGuessNumber}
                class="mt-3 w-full rounded-lg bg-emerald-500 text-neutral-900 font-medium py-2.5 text-sm hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
                aria-label="Match your number"
              >
                Match Your Number
              </button>
            </form>

            <div class="randomnum flex items-center justify-center">
              <div class="mb-4 mx-4 rounded-xl border border-neutral-800 bg-neutral-900/60 h-[85px] w-[85px] text-center">
                <span class="text-xs text-neutral-400">Random</span>
                <span class="text-xl font-semibold text-neutral-100">
                  <h1 className="text-[35px]">{isMatch ? randomNumber : "NA"}</h1>
                </span>
              </div>
            </div>

            {/* Score Progress bar */}
            <div class="relative z-10 px-4 pb-5">
              <div class="mb-3">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-xs text-neutral-300">Score</span>
                  <span class="text-xs font-medium text-emerald-400">{progressBar}%</span>
                </div>
                <div
                  class="h-2 w-full overflow-hidden rounded-full bg-neutral-800"
                  role="progressbar"
                  aria-label="Score progress"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="68"
                >
                  <div class={`w-[${progressBar}%] h-full bg-emerald-500`}></div>
                </div>
                <p class="mt-1.5 text-[11px] text-neutral-500">
                  Keep going to increase your score.
                </p>
              </div>
            </div>

            {/* Bottom Safe Area  */}
            <div class="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-neutral-900 to-transparent px-5 pb-4 pt-6">
              <nav class="mx-auto flex max-w-[220px] items-center justify-between">
                <button
                  type="button"
                  aria-label="Left action"
                  class="h-6 w-6 cursor-pointer rounded-full bg-neutral-800 ring-1 ring-inset ring-neutral-700"
                ></button>
                <button
                  type="button"
                  aria-label="Home action"
                  class="h-10 w-10 cursor-pointer rounded-full bg-emerald-500"
                ></button>
                <button
                  type="button"
                  aria-label="Right action"
                  class="h-6 w-6 cursor-pointer rounded-full bg-neutral-800 ring-1 ring-inset ring-neutral-700"
                ></button>
              </nav>
              <div class="mx-auto mt-3 h-1 w-20 rounded-full bg-neutral-700/80"></div>
            </div>

            {/* Subtle overlay  */}
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/0 via-white/0 to-white/0"></div>
          </div>
        </section>
      </main>
    </div>
  );
};
export default App;