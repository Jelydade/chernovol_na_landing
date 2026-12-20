import { WinterWish } from "./WinterWish";
import s from "./NewYear.module.css";

function Sprig() {
  return (
    <g id="fir">
      <path d="M0 0 Q55 5 104 0" fill="none" stroke="#766139" strokeWidth="2"/>
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(1 ${side})`}>
          {Array.from({ length: 42 }, (_, i) => {
            const x = i * 2.4;
            const y = (17 + 5 * Math.sin(i * 7.3 + side)) * (1 - i / 55);
            return <path key={i} d={`M${x} 1 Q${x+6} ${y*.7} ${x+15} ${y}`}
              stroke={["#255849","#709176","#386955","#a3ae85"][i%4]}
              strokeWidth="1.6" strokeLinecap="round" fill="none"/>;
          })}
        </g>
      ))}
    </g>
  );
}

function Corner({ right = false }) {
  return (
    <svg className={right ? s.right : s.left} viewBox="0 0 220 225">
      <g stroke="#b48b47" fill="none">
        <path d="M37 0V144 M94 0V85 M145 0V49"/>
        <path fill="#f3cf81" d="M145 42q1 12 9 13-8 1-9 13-1-12-9-13 8-1 9-13Z"/>
      </g>
      <g strokeLinecap="round">
        {["-18 9 77 1.15","-10 15 47 .9","-5 5 25 1.1","-3 6 6 1.15","45 -7 18 1","95 -10 12 1","0 50 62 .7","0 0 35 .92"].map(t => {
          const [x,y,a,k]=t.split(" ");
          return <use key={t} href="#fir" transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}/>;
        })}
      </g>
      {[[37,161,22],[94,100,16]].map(([x,y,r],i)=>(
        <g key={x} transform={`translate(${x} ${y}) scale(${r/22})`}>
          <rect x="-6" y="-27" width="12" height="7" rx="2" fill="#be9556"/>
          <circle r="22" fill={i === Number(right) ? "url(#gilt)" : "url(#jade)"}/>
          <path d="M-21 -6Q0 10 21 -6M-21 1Q0 17 21 1" stroke="#ffedbd" fill="none"/>
          <ellipse cx="-9" cy="-12" rx="5" ry="3" fill="white" opacity=".55" transform="rotate(-25 -9 -12)"/>
        </g>
      ))}
    </svg>
  );
}

const crystalArms = [
  "M0 0V-22 M-4-18L0-14L4-18 M-6-14L0-8L6-14 M-4-2L0-7L4-2",
  "M0 0V-21 M0-21L-3-16L0-12L3-16Z M-6-13L0-7L6-13 M-3-5H3",
  "M0 0V-22 M-5-17L0-12L5-17 M-6-10L0-6L6-10 M-6-13V-10H-9 M6-13V-10H9",
];

function Snowfall() {
  return (
    <div className={s.snow}>
      <svg width="0" height="0" style={{ display: "none" }}>
        <defs>
          {crystalArms.map((arm, variant) => (
            <g key={arm} id={`winter-crystal-${variant}`} fill="none" stroke="white"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {Array.from({ length: 6 }, (_, ray) => (
                <path key={ray} d={arm} transform={`rotate(${ray * 60})`} />
              ))}
              <circle r="2" fill="white" />
            </g>
          ))}
        </defs>
      </svg>
      {Array.from({ length: 42 }, (_, i) => {
        // Stable positions and phases for server rendering and hydration.
        const duration = 14 + (i * 7) % 13;
        const size = 16 + (i * 5) % 13;
        return (
          <svg
            key={i}
            viewBox="-24 -24 48 48"
            width={size}
            height={size}
            style={{
              left: `${(i * 61.803 + 3) % 100}%`,
              opacity: 0.52 + (i % 5) * 0.09,
              animationDuration: `${duration}s`,
              animationDelay: `-${duration * ((i * 37 + 9) % 101) / 101}s`,
            }}
          >
            <use href={`#winter-crystal-${i % crystalArms.length}`} />
          </svg>
        );
      })}
    </div>
  );
}

export function NewYear({ compact }: { compact: boolean }) {
  return (
    <WinterWish>
    <div aria-hidden="true" className={s.layer} data-compact={compact}>
      <svg width="0" height="0"><defs>
        <Sprig/>
        {Object.entries({gilt:["#fff5cd","#d9a451","#965b23"],jade:["#a5cfb2","#23705a","#10382e"]}).map(([id,colors])=>(
          <radialGradient key={id} id={id} cx=".32" cy=".24" r=".8">
            {colors.map((c,i)=><stop key={c} offset={i/2} stopColor={c}/>)}
          </radialGradient>
        ))}
      </defs></svg>
      <div className={s.wire}>
        {Array.from({length:6},(_,i)=>(
          <svg key={i} viewBox="0 0 240 48" preserveAspectRatio="none">
            <path d="M0 -3Q120 56 240 -3" fill="none" stroke="#837247" strokeWidth="1.15"/>
            {[20,60,100,140,180,220].map(x=>(
              <g key={x} transform={`translate(${x} ${118*x/240*(1-x/240)-3}) rotate(${(120-x)/5})`}>
                <rect x="-2" width="4" height="6" fill="#766547"/>
                <ellipse cy="9" rx="3.6" ry="5" fill="#fffadc" stroke="#edb65f"/>
              </g>
            ))}
          </svg>
        ))}
      </div>
      <Corner/><Corner right/>
      <Snowfall />
    </div>
    <div className={s.edges} aria-hidden="true" />
    </WinterWish>
  );
}
