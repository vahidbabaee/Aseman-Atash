import fs from 'node:fs'
import * as ii from 'three'

const source=fs.readFileSync('game/simulation.mjs','utf-8')
function part(from,to){
 let a=source.indexOf(from), b=source.indexOf(to,a)
 if(a<0||b<0)throw new Error(from)
 return source.slice(a,b)
}
import {fromRoad,grade,scenic} from '../game/land.mjs'
export const {Gu,oe,ji}=Function('ii','fromRoad','grade',part('const {Vector4',' var yy = {')+part('var AXD = {','var AXRECTS')+';return {Gu,oe,ji}')(ii,fromRoad,grade)
