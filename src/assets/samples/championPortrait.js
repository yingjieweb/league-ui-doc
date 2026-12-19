export default {
  basic: `
<lol-champion-portrait champion="Annie"></lol-champion-portrait>
<lol-champion-portrait champion="Nidalee"></lol-champion-portrait>
<lol-champion-portrait champion="AurelionSol"></lol-champion-portrait>`,
  url: `
<lol-champion-portrait url="https://ddragon.leagueoflegends.com/cdn/16.22.1/img/champion/Vi.png" aria-label="Vi"></lol-champion-portrait>
<lol-champion-portrait url="https://ddragon.leagueoflegends.com/cdn/16.22.1/img/champion/Poppy.png" aria-label="Poppy"></lol-champion-portrait>
<lol-champion-portrait url="https://ddragon.leagueoflegends.com/cdn/16.22.1/img/champion/Nidalee.png" aria-label="Nidalee"></lol-champion-portrait>`,
  size: `
<lol-champion-portrait champion="Lucian" size="small"></lol-champion-portrait>
<lol-champion-portrait champion="Lucian" size="middle"></lol-champion-portrait>
<lol-champion-portrait champion="Lucian" size="large"></lol-champion-portrait>`,
  active: `
<lol-champion-portrait champion="JarvanIV" :is-active="false"></lol-champion-portrait>
<lol-champion-portrait champion="JarvanIV" :is-active="true"></lol-champion-portrait>`
}