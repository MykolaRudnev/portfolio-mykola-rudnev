export function Storefront() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 -14 556 562"
      className="storefront mx-auto w-full max-w-[32rem] lg:mr-0 lg:max-w-none"
    >
      <defs>
        <pattern id="packing-tape" width="10" height="10" patternUnits="userSpaceOnUse">
          <path fill="#8daaff" d="M0 0h5v10H0z" />
        </pattern>
        <pattern id="screenprint" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#1040c7" />
        </pattern>
      </defs>

      <g transform="translate(43 367)">
        <path fill="#b9ceff" d="m0 0 278-139 192 96-278 139z" />
        <path fill="#1649ec" d="m0 0 192 96v61L0 61z" />
        <path fill="#08142b" d="m192 96 278-139v61L192 157z" />
        <g transform="matrix(1 -.5 1 .5 0 0)">
          <path fill="#779cff" d="M0 73h278v46H0z" />
          <path fill="url(#packing-tape)" d="M0 86h278v20H0z" />
        </g>
        <g transform="matrix(1 .5 0 1 0 0)">
          <path fill="#779cff" d="M73 0h46v31H73z" />
          <path fill="url(#packing-tape)" d="M86 0h20v31H86z" />
          <path fill="none" stroke="#fff" strokeWidth="3" d="M22 37V14l-7 7m7-7 7 7m12 16V14l-7 7m7-7 7 7M14 43h36" />
        </g>
        <g transform="matrix(1 -.5 0 1 192 96)">
          <path fill="#fff" d="M21 12h92v37H21z" />
          <path stroke="#08142b" strokeWidth="2" d="M29 17v27m12-27v27m5-27v27m7-27v27m15-27v27m16-27v27m10-27v27m11-27v27" />
          <path stroke="#08142b" strokeWidth="5" d="M35 17v27m25-27v27m15-27v27m14-27v27m10-27v27" />
          <path fill="#b9ceff" d="M183 22h74v5h-74zm0 12h44v5h-44z" />
        </g>
      </g>

      <path d="M43 198v169m470-212v169M235 294v169" stroke="#184bf2" strokeWidth="2" strokeDasharray="4 7" />

      <g className="data-plane">
        <path fill="#1649ec" d="m43 279 278-139 192 96-278 139z" />
        <path fill="#1035aa" d="m43 279 192 96v12L43 291z" />
        <path fill="#08142b" d="m235 375 278-139v12L235 387z" />
        <g transform="matrix(1 -.5 1 .5 43 279)">
          <g fill="#fff">
            <path d="M20 24h18v18H20zm0 30h18v18H20zm0 30h18v18H20zm0 30h18v18H20zm0 30h18v18H20z" />
            <path d="M53 29h83v8H53zm0 30h61v8H53zm0 30h106v8H53zm0 30h56v8H53zm0 30h84v8H53z" />
          </g>
          <path fill="#8daaff" d="M192 29h61v8h-61zm0 30h61v8h-61zm0 30h61v8h-61zm0 30h61v8h-61zm0 30h61v8h-61z" />
        </g>
      </g>

      <g className="store-plane">
        <path fill="#a5beff" d="m43 198 192 96v13L43 211z" />
        <path fill="#1649ec" d="m235 294 278-139v13L235 307z" />
        <g transform="matrix(1 -.5 1 .5 43 198)">
          <path fill="#eaf1ff" d="M0 0h278v192H0z" />
          <path fill="#cadbff" d="M16 45h120v131H16z" />
          <path fill="#1649ec" d="M53 60 30 88l17 15 8-9v64h49V94l8 9 17-15-23-28-14-4q-12 17-25 0Z" />
          <path fill="url(#screenprint)" d="M55 115q28-25 49-21v64H55Z" />
          <path fill="none" stroke="#fff" strokeWidth="4" d="m69 60q11 13 22 0" />
          <path fill="#08142b" d="M154 51h102v10H154zm0 19h65v10h-65zm0 25h36v6h-36z" />
          <path fill="#96b1f9" d="M154 117h19v13h-19zm27 0h19v13h-19zm27 0h19v13h-19zm27 0h19v13h-19z" />
          <path fill="#1649ec" d="M154 145h104v31H154z" />
          <path stroke="#fff" fill="none" strokeWidth="3" d="M192 160h28m-8-8 8 8-8 8" />
        </g>
        <g transform="matrix(1 -.5 0 1 43 198)">
          <path fill="#08142b" d="M0-32h278V0H0z" />
          <path fill="#1649ec" d="M-9-67h278l43 49H34Z" />
          <path transform="matrix(1 0 .87755 1 58.796 0)" stroke="#d7e5ff" strokeWidth="27.8" d="M32.7-67v49m55.6-49v49m55.6-49v49m55.6-49v49m55.6-49v49" />
          <path fill="#1649ec" d="M34-19h278V3H34Z" />
          <path fill="#d7e5ff" d="M61.8-19h27.8V3H61.8zm55.6 0h27.8V3h-27.8zm55.6 0h27.8V3H173zm55.6 0h27.8V3h-27.8zm55.6 0H312V3h-27.8z" />
          <path fill="#1139af" d="M-9-67 34-18V3L0-32Z" />
        </g>
      </g>

      <g transform="translate(450 210)">
        <path fill="#fff" stroke="#fff" strokeWidth="12" d="m0 0 5 84 19-17 16 32 19-9-17-31 25-4z" />
        <path fill="#08142b" d="m0 0 5 84 19-17 16 32 19-9-17-31 25-4z" />
      </g>
    </svg>
  )
}
