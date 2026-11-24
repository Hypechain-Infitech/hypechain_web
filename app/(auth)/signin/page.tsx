import Link from "next/link";

export default function SignIn() {
  return (
    <div className="grid min-h-screen w-full bg-[#090909] text-sm text-white min-[981px]:grid-cols-[1.2fr_0.8fr]">
      <section className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_20%_80%,#351022_0,transparent_34%)] px-[6vw] py-[45px] after:absolute after:top-[90px] after:right-[-180px] after:h-[500px] after:w-[500px] after:rounded-full after:border after:border-[#4a1a31] min-[981px]:block">
        <Link href="/" className="flex items-center gap-2.5 font-black tracking-[0.09em]">
          <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[#ff2d8d] tracking-normal">H</span>
          HYPECHAIN
        </Link>
        <div className="relative z-10 mt-[18vh] max-w-[760px]">
          <p className="text-[10px] font-extrabold tracking-[0.17em] text-[#999]">THE CREATOR COLLABORATION PLATFORM</p>
          <h1 className="mt-[18px] mb-[25px] text-[clamp(52px,6vw,86px)] leading-[0.96] font-bold tracking-[-0.06em]">Make your <span className="text-[#ff2d8d]">influence</span> count.</h1>
          <p className="max-w-[600px] text-[17px] leading-[1.65] text-[#aaa]">Connect with the people and opportunities that move your ideas forward.</p>
          <div className="mt-[52px] flex gap-[45px]">
            <div className="flex flex-col gap-1.5"><b className="text-xs">Connect</b><small className="text-[10px] text-[#707070]">Find your people</small></div>
            <div className="flex flex-col gap-1.5"><b className="text-xs">Collaborate</b><small className="text-[10px] text-[#707070]">Create together</small></div>
            <div className="flex flex-col gap-1.5"><b className="text-xs">Grow</b><small className="text-[10px] text-[#707070]">Build your impact</small></div>
          </div>
        </div>
      </section>
      <main className="grid place-items-center bg-[#0d0d0d] p-[35px] min-[981px]:border-l min-[981px]:border-[#202020]">
        <div className="w-full max-w-[430px]">
          <Link href="/" className="mb-10 flex items-center gap-2.5 font-black tracking-[0.09em] min-[981px]:hidden">
            <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[#ff2d8d] tracking-normal">H</span>
            HYPECHAIN
          </Link>
          <p className="text-[10px] font-extrabold tracking-[0.17em] text-[#999]">WELCOME BACK</p>
          <h2 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">Sign in to Hypechain</h2>
          <p className="text-[#8d8d8d]">Enter your details to continue to your account.</p>
          <div className="mt-[26px]">
            <label className="my-[13px] block text-[10px] text-[#aaa]" htmlFor="email">Email address
              <input className="mt-[7px] w-full rounded-[9px] border border-[#292929] bg-[#141414] p-3 text-sm text-white outline-none focus:border-[#ff2d8d]" id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
            </label>
            <label className="my-[13px] block text-[10px] text-[#aaa]" htmlFor="password">Password
              <input className="mt-[7px] w-full rounded-[9px] border border-[#292929] bg-[#141414] p-3 text-sm text-white outline-none focus:border-[#ff2d8d]" id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" />
            </label>
            <button className="mt-3 w-full rounded-[9px] bg-[#ff2d8d] px-3.5 py-2.5 font-bold text-white transition duration-200 hover:-translate-y-px hover:shadow-[0_8px_26px_rgba(255,45,141,0.18)]" type="button">Sign in</button>
          </div>
          <p className="mt-3.5 text-center text-xs text-[#8d8d8d]">Don’t have an account? <Link className="font-bold text-[#ff69ad] hover:underline" href="/signup">Sign up</Link></p>
        </div>
      </main>
    </div>
  );
}
