export default function DeviceScreens() {
  return (
    <>
      {/* Matrix3D-synced phone & watch app screens */}
      <div className="screens fixed inset-x-0 top-0 z-0 h-[100lvh] w-full overflow-hidden bg-[#06182a] pointer-events-none">
        <div
          className="phone-screen"
          role="img"
          aria-label="Ordexe app showing today's WhatsApp orders"
        >
          <div className="view morning text-center">
            <div className="absolute inset-0 bg-[radial-gradient(90%_75%_at_50%_20%,#2563eb_0%,#0952df_48%,#061436_100%)]" />
            <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(120deg,rgba(255,255,255,0.22)_0px,rgba(255,255,255,0.22)_1px,transparent_1px,transparent_7px)]" />
            <p className="hello relative mt-[76px] text-[19px] font-semibold">
              Orders today
            </p>
            <b className="score relative mt-[24px] mr-[11px] block font-serif text-[188px] font-normal leading-[0.86] tracking-[-11px]">
              24
            </b>
            <p className="under relative -mt-[10px] text-[19px] font-semibold">
              Ready to confirm
            </p>
            <div className="sheet absolute inset-x-[16px] bottom-[34px] rounded-[32px] bg-[rgba(250,252,254,0.94)] px-[22px] pt-[22px] pb-[8px] text-left text-ink">
              <h4 className="mb-[8px] text-[22px] leading-[28px] font-bold">
                Your store
              </h4>
              <p className="flex justify-between border-t border-[rgba(12,28,43,0.1)] py-[14px]">
                <span>WhatsApp inbox</span>
                <b className="font-normal text-[rgba(12,28,43,0.62)] tabular-nums">
                  18 confirmed
                </b>
              </p>
              <p className="flex justify-between border-t border-[rgba(12,28,43,0.1)] py-[14px]">
                <span>Total revenue</span>
                <b className="font-normal text-[rgba(12,28,43,0.62)] tabular-nums">
                  ৳28,400
                </b>
              </p>
            </div>
          </div>
          <div className="view tracking" aria-hidden="true" />
          <div className="view waking" aria-hidden="true" />
          <div className="view weekly" aria-hidden="true" />
          <div className="view sound" aria-hidden="true" />
          <div className="view beats" aria-hidden="true" />
          <div className="view sealed" aria-hidden="true" />
          <div className="view bedside" aria-hidden="true" />
          <div
            className="bar absolute inset-x-0 top-0 z-20 h-[54px]"
            aria-hidden="true"
          >
            <b className="absolute top-[22px] left-[22px] w-[106px] text-center text-[17px] leading-[22px] font-semibold tracking-[-0.4px]">
              9:41
            </b>
            <i className="island absolute top-[12px] left-[138px] h-[37px] w-[126px] rounded-[19px] bg-black" />
            <svg
              viewBox="0 0 78 13"
              className="absolute top-[27px] right-[36px] w-[78px] fill-current"
            >
              <path d="M0 8.6c0-.6.5-1 1-1h1c.6 0 1 .4 1 1V11c0 .6-.4 1-1 1H1c-.5 0-1-.4-1-1zM5 6.400c0-.6.4-1 1-1h1c.500 0 1 .4 1 1V11c0 .6-.5 1-1 1H6c-.6 0-1-.4-1-1zM10 3.700c0-.6.4-1 1-1h1c.5 0 1 .4 1 1V11c0 .6-.5 1-1 1h-1c-.6 0-1-.4-1-1zM15 1c0-.6.400-1 1-1h1c.5 0 1 .4 1 1v10c0 .6-.5 1-1 1h-1c-.6 0-1-.4-1-1z" />
              <path d="M34.300 2.500c2.500 0 4.800.9 6.600 2.600.1.100.3.100.5 0l1.200-1.300c.1-.1.1-.4 0-.5a12 12 0 0 0-16.600 0c-.1.1-.1.4 0 .5l1.200 1.300c.2.1.4.1.5 0 1.800-1.700 4.100-2.600 6.600-2.600zm0 4.100c1.400 0 2.700.5 3.700 1.400.1.200.4.200.5 0l1.300-1.200c.1-.2.1-.4 0-.6a8 8 0 0 0-11 0c-.1.200-.1.400 0 .6l1.300 1.200c.1.200.4.200.5 0 1-.9 2.300-1.400 3.700-1.400zm2.500 2.800c.1.100.1.400 0 .5l-2.200 2.200a.4.400 0 0 1-.5 0L31.800 9.900c-.1-.1-.1-.4 0-.5a3.900 3.900 0 0 1 5 0z" />
              <rect
                x="50.500"
                y=".5"
                width="23"
                height="11.500"
                rx="3.600"
                fill="none"
                stroke="currentColor"
                opacity=".4"
              />
              <path
                opacity=".45"
                d="M75 4.200v4.200c.9-.3 1.400-1.200 1.400-2.100S75.900 4.500 75 4.200z"
              />
              <rect x="52" y="2" width="18" height="8.500" rx="2.300" />
            </svg>
          </div>
          <i
            className="homebar absolute bottom-[8px] left-[131px] z-20 h-[5px] w-[140px] rounded-[3px] bg-current"
            aria-hidden="true"
          />
        </div>
        <div className="watch-screen" aria-hidden="true" />
      </div>

      {/* Three.js WebGL sky, clouds, bedroom & 3D devices */}
      <canvas
        className="scene fixed inset-x-0 top-0 z-1 h-[100lvh] w-full pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
