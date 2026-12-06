import type { Content, ZoneDef } from '../../sim/content/types.ts';
import type { World } from '../../sim/world/types.ts';
import { readyBenchHero, refillHero } from '../../sim/world/bench-hero.ts';
import { generateItem, slotOf } from '../../sim/items.ts';
import { createRng } from '../../sim/rng.ts';
import { refreshPlayer } from '../../sim/world/character.ts';

const PROFILES = [
  {
    "id": "varda",
    "label": "Varda • Ferrovel",
    "ids": [
      "eldra_lab_varda_0",
      "eldra_lab_varda_1",
      "eldra_lab_varda_2",
      "eldra_lab_varda_3",
      "eldra_lab_varda_4",
      "eldra_lab_varda_5",
      "eldra_lab_varda_6"
    ]
  },
  {
    "id": "surn",
    "label": "Surn • Fagulha",
    "ids": [
      "eldra_lab_surn_0",
      "eldra_lab_surn_1",
      "eldra_lab_surn_2",
      "eldra_lab_surn_3",
      "eldra_lab_surn_4",
      "eldra_lab_surn_5",
      "eldra_lab_surn_6"
    ]
  },
  {
    "id": "veyra",
    "label": "Veyra • Talhe Rubro",
    "ids": [
      "eldra_lab_veyra_0",
      "eldra_lab_veyra_1",
      "eldra_lab_veyra_2",
      "eldra_lab_veyra_3",
      "eldra_lab_veyra_4",
      "eldra_lab_veyra_5",
      "eldra_lab_veyra_6"
    ]
  }
] as const;
export { labRequested } from './mode.ts';
function selection(): typeof PROFILES[number] { return PROFILES.find(p => p.id === new URLSearchParams(window.location.search).get('kit')) ?? PROFILES[0]; }
export function labContent(content: Content): Content {
  const base = content.zones.get('proving_ground');
  const forest = content.zones.get('hall_of_time');
  if (base === undefined || forest === undefined) return content;
  const combat = new URLSearchParams(window.location.search).get('combat') === '1';
  const lab: ZoneDef = { ...base, ambience: {...forest.ambience, background:'#a8c3d9', skyColor:'#e0edff', keyColor:'#fff4d7', skyIntensity:5, keyIntensity:4}, floors: {...forest.floors}, outside: base.outside === null ? null : {...base.outside, surface:'forest'}, playerStart:{x:18,z:18}, name: 'Central de Treinamento • Vanguarda', level: 35, levelUpTo: 45, duel: null, exits: [], scatter: [], props: base.props.filter(p => p.x < 0 || p.z < 0 || p.x > 36 || p.z > 36), packs: !combat ? [] : forest.packs.slice(0,3).map((p,i) => ({...p, x: [23,25,16][i] ?? 22, z: [12,24,27][i] ?? 20, level: 38, when: [], members: p.members.slice(0,1).map(m => ({...m,count:3}))})), packReturn: {after: 8, away: 5} };
  const zones = new Map(content.zones); zones.set(lab.id,lab);
  return {...content, zones, world: {...content.world, start: lab.id}};
}
export function prepareLab(world: World): void {
  const profile = selection();
  const player = world.player;
  player.hero = 'man';
  player.appearance = {physique: 76, hairStyle: 3, skinTone: 1, hairColor: 1, eyeColor: 3};
  readyBenchHero(world,{seed: 20261206,level:45,weapon:null,bar:world.content.player.skillBar.map(s=>s.skill)});
  const rng = createRng(321);
  let index = 0;
  for (const set of PROFILES) for (const id of set.ids) {
    const item = generateItem(world.content,rng,world.nextItemUid++,45,id,'common');
    if (item === null) continue;
    const slot = slotOf(world.content,item);
    if (slot !== null && set.id === profile.id) player.equipped[slot] = item;
    else if (index < player.inventory.length) player.inventory[index++] = item;
  }
  refreshPlayer(world); refillHero(world);
  world.events = [];
}
export function mountLab(world: World): void {
  const panel = document.createElement('section');
  panel.style.cssText = 'position:fixed;top:56px;left:14px;width:242px;z-index:72;background:#101b28ed;color:#eee4cf;border:1px solid #a58b60;border-radius:8px;padding:12px;font:13px system-ui;box-shadow:0 4px 20px #0008';
  const heading=document.createElement('strong');heading.textContent='CENTRAL DE TREINAMENTO';heading.style.cssText='display:block;color:#e9c88b;letter-spacing:.08em;margin-bottom:8px';panel.append(heading);
  const info=document.createElement('div');info.textContent='Vanguarda • nível 45 • sessão isolada';panel.append(info);
  const select=document.createElement('select');select.style.cssText='width:100%;margin:10px 0;background:#20354a;color:#fff;padding:6px';for(const p of PROFILES){const opt=document.createElement('option');opt.value=p.id;opt.textContent=p.label;select.append(opt)}select.value=selection().id;
  select.onchange=()=>{const url=new URL(window.location.href);url.searchParams.set('kit',select.value);window.location.href=url.toString()};panel.append(select);
  const button=(label:string,fn:()=>void):void=>{const b=document.createElement('button');b.textContent=label;b.style.cssText='display:block;width:100%;padding:6px;margin:5px 0;background:#253c50;color:#eee;border:1px solid #746549;border-radius:4px';b.onclick=fn;panel.append(b)};
  button('Restaurar vida / Ímpeto / recargas',()=>{refillHero(world);for(const key of Object.keys(world.player.cooldowns))delete world.player.cooldowns[key]});
  button(new URLSearchParams(window.location.search).get('combat') === '1' ? 'Inspecionar equipamentos (sem inimigos)' : 'Iniciar combate (9 inimigos)',()=>{const url=new URL(window.location.href);if(url.searchParams.get('combat')==='1')url.searchParams.delete('combat');else url.searchParams.set('combat','1');window.location.href=url.toString()});
  button('Reiniciar treinamento',()=>window.location.reload());
  button('Voltar à aventura',()=>{const url=new URL(window.location.href);url.pathname='/adventure/';url.search='';url.hash='';window.location.href=url.toString()});
  const hint=document.createElement('small');hint.textContent='O: equipamentos • P: atributos • Q/R/F/Z/X/V/T/G: técnicas • Espaço: esquiva';hint.style.cssText='display:block;margin-top:8px;color:#b9c6d3;line-height:1.6';panel.append(hint);
  for(const event of ['pointerdown','pointerup','click','keydown','keyup','wheel'])panel.addEventListener(event,e=>e.stopPropagation());
  document.body.append(panel);
}
