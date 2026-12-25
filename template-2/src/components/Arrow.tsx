export function Arrow({direction='up-right'}:{direction?:'up-right'|'down'}) {
 return <span aria-hidden="true" className={direction==='down'?'css-arrow down':'css-arrow'}/>;
}
