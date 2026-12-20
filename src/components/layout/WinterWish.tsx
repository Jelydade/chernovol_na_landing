"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./NewYear.module.css";

const newYear = Date.parse("2027-01-01T00:00:00+03:00");

const wishes = [
  "Пусть в новом году будет больше вечеров, когда можно никуда не спешить.",
  "Желаю вам чаще слышать от близких «я рядом» и верить этим словам.",
  "Пусть среди больших планов найдётся место для маленьких радостей. Например, для прогулки по первому снегу.",
  "Пусть в новом году у вас будет время на то, что вы давно хотели попробовать.",
  "Желаю вам людей, с которыми тепло и в разговоре, и в тишине.",
  "Пусть хотя бы одно утро этих праздников начнётся с вопроса «А чего мне сегодня хочется?»",
  "Пусть в новом году чаще звонят те, чей голос сразу делает день теплее.",
  "Желаю вам долгих завтраков, любимой музыки на кухне и разговоров, которые не хочется заканчивать.",
  "Пусть в этом году вам будет так же легко принимать заботу, как и дарить её.",
  "Желаю вам однажды оглянуться и с улыбкой подумать «Как много у меня получилось!»",
  "Пусть у вас и ваших близких появится маленькая традиция, которую вы будете ждать весь год.",
  "Желаю вам вечера, когда за окном тихо падает снег, в руках тёплая чашка, а все дела могут подождать.",
  "Пусть в новом году найдётся время перечитать любимую книгу и снова почувствовать себя дома.",
  "Желаю вам чаще смеяться до слёз с теми, кто понимает вас с полуслова.",
  "Пусть в трудный день рядом окажется человек, который обнимет и выслушает.",
  "Желаю вам беречь свои силы и с удовольствием оставлять в календаре дни без планов.",
  "Пусть этой зимой сбудется одно маленькое желание, о котором вы помните ещё с детства.",
  "Пусть в новом году вы чаще говорите с собой так же тепло, как с самым дорогим человеком.",
];

export function WinterWish({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(-1);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    if (index < 0 || celebrating) return;
    let timer: number;
    function schedule() {
      const remaining = newYear - Date.now();
      if (remaining <= 0) {
        setCelebrating(true);
        return;
      }
      timer = window.setTimeout(schedule, Math.min(remaining, 86_400_000));
    }
    schedule();
    return () => window.clearTimeout(timer);
  }, [index, celebrating]);

  function nextWish() {
    setCelebrating(Date.now() >= newYear);
    setIndex(current => (current + 1) % wishes.length);
  }

  return (
    <>
      <button className={s.bauble} type="button" aria-label="Открыть новогоднее пожелание"
        aria-haspopup="dialog"
        onClick={() => {
          nextWish();
          dialog.current?.showModal();
        }}>
        <svg viewBox="0 0 64 72" aria-hidden="true">
          <circle cx="32" cy="8" r="6" fill="none" stroke="#ae8136" strokeWidth="2"/>
          <rect x="24" y="9" width="16" height="9" rx="2" fill="url(#gilt)"/>
          <circle cx="32" cy="41" r="29" fill="url(#jade)" stroke="#ffdfa1" strokeWidth="1.5"/>
          <g transform="translate(32 41)" stroke="#ffe8b0" strokeWidth="1.7" strokeLinecap="round" fill="none">
            {[0,60,120,180,240,300].map(a=><path key={a} transform={`rotate(${a})`} d="M0 0V-18M-5-14L0-9L5-14M-4-7L0-4L4-7"/>)}
          </g>
          <path d="M9 34Q12 23 23 20" fill="none" stroke="#fff" opacity=".6" strokeWidth="3" strokeLinecap="round"/>
        </svg>
        <span>Пожелание на Новый год</span>
      </button>
      {children}
      <dialog ref={dialog} className={s.postcard} aria-labelledby="wish-title"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className={s.paper}>
          <button type="button" className={s.close} aria-label="Закрыть" onClick={()=>dialog.current?.close()}>×</button>
          <svg viewBox="0 0 420 125" className={s.landscape} aria-hidden="true">
            <circle cx="208" cy="51" r="27" fill="#ffdb92"/>
            <path fill="#447866" d="M0 32Q120 44 260 111L420 40V125H0Z"/>
            <path fill="#90b5a3" d="M0 98Q90 120 210 83T420 55V125H0Z"/>
            {[35,70,113,285,320,378].map((x,i)=><path key={x} fill="#124e40"
              transform={`translate(${x} 111) scale(${[1,.74,.45,.6,.95,1.15][i]})`}
              d="M0-83L-15-51H-8L-22-29H-12L-28-6H-3V4H3V-6H28L12-29H22L8-51H15Z"/>)}
            <path fill="var(--surface)" d="M0 95Q75 86 180 109T420 88V125H0Z"/>
            {Array.from({length:42},(_,i)=><circle key={i} cx={(i*83)%420} cy={(i*i*13)%93} r={i%3===0?1.7:1} fill="#fff9dc"/>)}
          </svg>
          <h2 id="wish-title" aria-live="polite">
            {celebrating ? "С Новым годом!" : "С наступающим Новым годом!"}
          </h2>
          <div aria-live="polite"><p key={index}>{wishes[index]}</p></div>
          <button type="button" className={s.again} onClick={nextWish}>Ещё пожелание</button>
        </div>
      </dialog>
    </>
  );
}
