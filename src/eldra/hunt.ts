import type { Command, MonsterState, World } from '../../sim/world/types.ts';
import { playerMayStrike } from '../../sim/world/factions.ts';
import { blockedFlask, isRestoring } from '../../sim/world/flasks.ts';
import { readyToRepeat } from '../../sim/world/skills.ts';

type Doctrine = 'balanced' | 'offense' | 'control' | 'boss' | 'safe';
const orders: Readonly<Record<Doctrine, readonly number[]>> = {
  balanced: [2, 7, 1, 6, 3, 8, 9, 0], offense: [9, 8, 7, 2, 1, 6, 3, 0], control: [6, 2, 7, 8, 1, 3, 9, 0],
  boss: [9, 8, 2, 7, 1, 3, 0], safe: [4, 2, 1, 7, 6, 0],
};
const labels: Readonly<Record<Doctrine, string>> = {
  balanced: 'Adaptativa', offense: 'Explosão', control: 'Controle de grupos', boss: 'Chefe', safe: 'Sobrevivência',
};

export function createEldraHunt(world: World, send: (command: Command) => void): { show: (on: boolean) => void; step: (dt: number, manual: boolean) => void } {
  const panel = document.createElement('div');
  panel.id = 'eldra-hunt';
  panel.hidden = true;
  panel.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:70;display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;max-width:94vw;background:#101b24ee;color:#eadab2;border:1px solid #9b8558;border-radius:7px;padding:7px 10px;font:600 12px system-ui;box-shadow:0 3px 12px #0008';
  const title = document.createElement('strong');
  title.textContent = 'ELDRA • 0.4.2';
  panel.append(title);
  const toggle = document.createElement('button');
  toggle.textContent = 'Caça [B]: OFF';
  panel.append(toggle);
  const mode = document.createElement('select');
  for (const id of Object.keys(labels) as Doctrine[]) {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = labels[id];
    mode.append(option);
  }
  panel.append(mode);
  const auto = document.createElement('input');
  auto.type = 'checkbox';
  auto.checked = true;
  const autoLabel = document.createElement('label');
  autoLabel.append(auto, ' Poções auto');
  panel.append(autoLabel);
  function threshold(text: string, value: number): HTMLInputElement {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '10';
    input.max = '90';
    input.step = '5';
    input.value = String(value);
    input.style.width = '44px';
    label.append(text, input, '%');
    panel.append(label);
    return input;
  }
  const hp = threshold('Vida ', 55);
  const mp = threshold('Mana ', 35);
  for (const element of [toggle, mode, hp, mp]) element.style.cssText += ';background:#263b48;color:#f5e5c3;border:1px solid #806d4d;border-radius:4px;padding:4px';
  for (const event of ['pointerdown', 'pointerup', 'click', 'keydown', 'keyup', 'wheel']) panel.addEventListener(event, (e: Event): void => e.stopPropagation());
  document.body.append(panel);
  panel.style.display = 'none';
  let enabled = false;
  let wait = 0;
  let manualWait = 0;
  const toggleHunt = (): void => {
    enabled = !enabled;
    toggle.textContent = enabled ? 'Caça [B]: ON' : 'Caça [B]: OFF';
    toggle.style.color = enabled ? '#aaf2b2' : '#f5e5c3';
    if (!enabled) send({ type: 'stop' });
  };
  toggle.addEventListener('click', toggleHunt);
  window.addEventListener('keydown', (event: KeyboardEvent): void => {
    if (panel.hidden || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.code === 'KeyB') { event.preventDefault(); toggleHunt(); }
    if (event.code === 'KeyK') { event.preventDefault(); mode.focus(); }
  });
  function ratio(input: HTMLInputElement, fallback: number): number {
    const n = Number(input.value);
    return Number.isFinite(n) && input.value !== '' ? Math.max(10, Math.min(90, n)) / 100 : fallback;
  }
  function distance(monster: MonsterState): number {
    return Math.hypot(monster.pos.x - world.player.pos.x, monster.pos.z - world.player.pos.z);
  }
  return {
    show(on: boolean): void { if (panel.hidden === !on) return; panel.style.display = on ? 'flex' : 'none'; panel.hidden = !on; },
    step(dt: number, manual: boolean): void {
      const player = world.player;
      if (manual) manualWait = 1.0;
      manualWait = Math.max(0, manualWait - dt);
      wait -= dt;
      if (wait > 0 || !player.alive || world.dialogue !== null || world.service !== null || world.scene !== null || world.wake !== null) return;
      wait = 0.22;
      if (auto.checked) {
        for (let i = 0; i < player.flasks.length; i++) {
          const flask = player.flasks[i];
          if (flask === undefined || isRestoring(flask) || blockedFlask(player, flask) !== null) continue;
          const low = flask.def.resource === 'life' ? player.life / Math.max(1, player.maxLife) <= ratio(hp, 0.55) : player.mana / Math.max(1, player.stats.maxMana) <= ratio(mp, 0.35);
          if (low) send({ type: 'flask', slot: i });
        }
      }
      if (!enabled || manualWait > 0 || player.action !== null || world.party !== null) return;
      const foes = world.monsters.filter((m: MonsterState): boolean => playerMayStrike(world, m) && m.def.dormant === null && distance(m) <= 18);
      foes.sort((a: MonsterState, b: MonsterState): number => distance(a) - distance(b));
      const target = foes[0];
      if (target === undefined) return;
      const requested = mode.value as Doctrine;
      const key = requested === 'balanced' ? player.life / Math.max(1, player.maxLife) < 0.55 ? 'safe' : target.def.boss !== null ? 'boss' : foes.length >= 3 ? 'control' : 'balanced' : requested;
      const slot = orders[key].find((i: number): boolean => {
        const skill = player.skills[i];
        return skill !== undefined && skill !== null && skill.delivery.type !== 'dash' && readyToRepeat(player, skill);
      });
      if (slot === undefined) return;
      if (player.intent.type === 'attack' && player.intent.targetId === target.id && player.intent.slot === slot) return;
      send({ type: 'skill', slot, aim: { ...target.pos }, targetId: target.id });
    },
  };
}
