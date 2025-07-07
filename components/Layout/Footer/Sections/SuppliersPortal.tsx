// import Image from 'next/image';
// interface Props {
//   title: string;
// }
// const SuppliersPortal = (props: Props) => {
//   return (
//     <div className="flex items-end mx-4 lg:mx-0 pt-4 lg:p-0 md:mb-6 lg:mb-0 ">
//       <div className="flex items-center">
//         <div className="h-8 w-8 relative shrink-0">
//           <Image
//             src={
//               'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAADAFBMVEUAAAClzk14uQB3uADL4pjE34t/ugCMnHp6ugB9uQDP5J+PqmajzUje7b56uACNjL90d46TibWEuwCz1mrk8Ml8ugCz1md5uQB5uACQon+CuwB9uwB8wADM45uDugDs9dnn8tCSxCKLuSfA3IKdt2aMuC/B3YV1uACkn5SLpEGSsUlsdoGDugCBqy2EwACIqliIsi1yjmSFriSjrIScqomTtUWbvkeAvQCVukKOmG1/rg6cu1bv9uCdsmicyTiEswmbtF3Y6bPM452BmF58iW2HnnR+tgCRuzLR5qbD3oenw1yes3uIsymAugCSsmOSop6BtQB/twCGtgmhrJKVqzqiuYa+236rxWeYwEWdvGF8pxN3cp+OpGR9sgCUp46JoWuGpVGHwgCZu1SJvQCNuyCPuiV/uQCFtyJ6tgCAlneilZaQp3yUuEiJtwuPvRdPRnKFuwCCpkmNom15pCt+vwBvgFWau1V8tAmPwxSFnF2ct1SCwABwhX+PtxqKnXSIo1aWl2vi78aLsS+PtEmMwRKZyDmItBmWk7KtvnKSxASYxR2Yxx2ZuVqDpiOoxFmStjf///95twB5uAB4twB6uAB3twBvswBusgB2tgBwswBtsgBztQB0tQBxtABwtABytQB1tgB3twBuswCAuwD+/vuGvgCLwQBytAD9/vprsQB0uAB4vAB9ugDU6KqCvAB0twCEvQD4+/DG34////57ugB2uQDT56h2uADt9dtytwD+//13ugC62XXz+Obg7sDh7sJqsQDb67f5/PPv9t+XxyiJwAF7vgDK4pXq9NXr9NZnrwDj8MiNwgT8/fihzESq0FJtswC72nh2vQCt0l6Yxy6XxySZyDH0+emnz1HQ5aKr0lh2vACUxhrc7Lqs0lqdyjXa6rSeyz6p0Fbn8s601236/Pbl8Mv3+u6PwxposACmz0yw1GG312/8/fbI4ZPy+OWcyTLz+Oen0FN0uQCQww+Nwg/S5qPt9dxkrgCWxiXW6a/v9uDp89O32HJytgBeqwAzFcxXAAAA4HRSTlMA/vj8/v7pAvXu/gX+/u4GGhHb/v/y/vnuF+H1/v7S///+uv4Vrf76C6t6L9a454WlbqwyHoZF8GRiwyX+Ef/EQv7+ZSBy5YT+/mFKteV3PMvZzyafTv5ypI2ZNlvUU0Vv5Fq3sazpuOgpLywxv58ZyIlUuPlre8P+NlvpWrJaZlr/oJv+/ssmcrizszmfgo7////////////////////////////////////////////////+//////////////7////////////////////+/////////////////////rr9QlAAAAVDSURBVHjafZV3XBRHFMcXBI92qBQ1KioWLLF3E4MxllhiYktMTG+k916N6T27s/vZvre7d94dVyie0jykg9JBFATESItYsSZiIZm5A04U8/tr3nvfz5s3b95nBrtJgeN+Xf37lt82bflj85qNEzXY7aW55977x4SEe/eDGuIX8/3XC+4OvB077tMvYrwTZD2v0+l1+gpdWr/wkXNn95k9cM14/6QEHU0a88rKy09EXzLIejnBO+TDObeyd0wfliTrlYstyWG5Ncd2HDu3r8FRZqB1Vr8x825mX5vhZ9WJ1XtTc3bi3Sqt0Q6Op2VnyMIBvdjZL+1KYPJ9c2Px3tqh9RJ1zhXLb6RfHVOfxjVmnsZvVXuUgan/bLmHHTipoNNcNwrvU621Rn3Bis+72QHvTLBydVd7wqMclemV2t3dZmxcIm0b+UkX/O60eiYotYcdXSazqpSf3OPYHmGXR8wa5C7irgK6pNgTStdbBEEqiv7HU0mlZA1f6oJn+llJH0/DUg9kURSgGHuAp+7car1z8TJXYhsddM4TOGpkKIIAohRa6nHGUWnhWzWY5qvwNOqKJzGeHE8jmGXOH/M4a8r0Fx4YhE3cVF9xdg8qrCEiIqMUJumGD0E4p7lwB4J3B6id/R/CfthwQfaFF7fTx0jsyg8ohZk9cPuptg6viNPoJCW6IQ9iD/vr4jOgtajjMs9djryGxxn0bripNfaMUMQXJS6B4ZwjdMp4bLM3n3cVnQsm3CWQyfi1yCwACEpSxuLtQcdJwDGD0c04BHUd9tiEihPoJH8bOABYcS8eG6XQFCCLIkfjhdU8oFhzOTr+EqpzPfaoQA/O6YGVvXB0qhSFEPJrd+OFZxkAFHP5dhgPS5TWYj/L0iPoBLV2BMtn4DKzhBaVStiYawd46JMOocyFJp0/9pMsRaHuZyRaSIqDNbsYgXWg8fQ6TlJm7hTuageEf+nKnBPKikA63w6X2nxGpU/GwlOtNAhAatuG4H0wc0/NeG6jUGRC/poWVqS4/GRIl6Zn8fHuuSmOl9d2dQPp+vGisadzs33qDGZVZc2m9NptOalt/xqbYQx1I2E99qN3RUcuss7lkS0NPkGJCiMSAseSEk18G5p99DvVgbv63JmyDt2gIROPbY47f8n3ihebRSuAtZ89YhIBKfAWoyPDy+Srbcdb69ANbtyQJjsW+Uaq0n3atiIJwFHWG7NLT/IqoCg1S1yVaeATm7btu4hmY+I3zs4OL9JiKRl1nRcoAMeC7xiNR8kiWgJLXlijRW/5uM6eAKdO8+V8pyIpFBfd3MSxCCD5E3vwlXaOIqBBH848wgDSLKg2OM/YwMU2lQRAH/RXGe2CVe5UKa418W74oraFIQHBOsOXauA7+4GfDe7HHCqOZlQEC5QPfA4aeRIg2HQ0XQ/dYP9HyzCot94YwRKAaSo+wKA4RRsb4Lt1kmGRwRmTx3IqIJ3zF2IuPdX/AkEwVcUH3bAu/gq8xiZedRsBDoElUvZPGtT1Ik1/30kyVc15POmuObQVzzYygICwZAhYqbCq7cnHe97mWQVOLjruIE26AP5SGJ5OK6612b5qlSjann0C69Gd7xUkUYeNrAsGgnKmsNpCEVDwNg+bxKSXnwnEbqCnjrCaWQBcAMn9WWUQIIwMQpRt02b2/lhemTHcqsKYm1ZVtIfLJFOsIQsCb/5TJg9LUt04ACosyI2qScOnPt3HJzjvRf8UmJIkCZdIKDVlyJTJc/r+B597Ica7C0ek2s9v5NzXNf/zwz4/JSY4eOjQocHBw95+c3XvH/Y/DUmIxjCO92IAAAAASUVORK5CYII='
//             }
//             layout="fill"
//             alt="supplier portal logo"
//           />
//         </div>
//         <div className="ml-3">{props.title}</div>
//       </div>
//     </div>
//   );
// };

// export default SuppliersPortal;
