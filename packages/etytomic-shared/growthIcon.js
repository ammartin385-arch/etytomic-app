// One shared symbol for both clients: the cross forms the stem; new leaves grow below its arms.
export const GROWTH_CROSS_PATH='M12 2v20M6.5 7h11M12 19C6.5 19 3 16.5 3 12c5.5 0 9 3 9 7Zm0 0c5.5 0 9-2.5 9-7-5.5 0-9 3-9 7Z';
export function createGrowthIcon(React){
 return function GrowthIcon({size=22,...props}){
  return React.createElement('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,...props},React.createElement('path',{d:GROWTH_CROSS_PATH}));
 };
}
