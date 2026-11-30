import type {CSSProperties} from 'react';
export function SignalTrace({d,delay=0,color='var(--brand-signal, var(--c-yellow-200))'}:{d:string;delay?:number;color?:string}){
 return <path d={d} pathLength="1" fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" className="motion-signal" style={{'--signal-delay':delay+'ms'} as CSSProperties} aria-hidden="true"/>;
}
export function OrbitSignal({cx,cy,r}:{cx:number;cy:number;r:number}){
 return <g className="motion-orbit" style={{transformOrigin:cx+'px '+cy+'px'}} aria-hidden="true"><circle cx={cx+r} cy={cy} r="2.7" fill="var(--brand-signal, var(--c-yellow-200))"/><circle cx={cx+r} cy={cy} r="6" fill="none" stroke="var(--brand-signal, var(--c-yellow-200))" opacity=".28"/></g>;
}
