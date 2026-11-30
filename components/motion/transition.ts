'use client';
type TransitionDocument=Document & {startViewTransition?:(update:()=>void)=>{finished:Promise<void>;updateCallbackDone:Promise<void>}};
export function transitionTheme(update:()=>void){
 const doc=document as TransitionDocument;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!doc.startViewTransition){update();return;}
 let applied=false;const apply=()=>{if(!applied){applied=true;update();}};
 try{const transition=doc.startViewTransition(apply);void transition.finished.catch(apply);void transition.updateCallbackDone.catch(apply);}catch{apply();}
}
