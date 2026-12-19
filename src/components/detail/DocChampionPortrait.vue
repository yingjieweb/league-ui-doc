<template>
  <div class="doc-champion-portrait">
    <doc-post>
      <h1>Champion Portrait</h1>
      <p>Display a champion portrait with an optional selected state.</p>
      <p v-if="!portraitAvailable">This component is available in the development build.</p>
      <template v-else>
        <h2>Champion select</h2>
        <section class="champion-select" aria-label="Champion select">
          <div class="champion-select__controls">
            <label>
              Champion
              <input v-model.trim="query" type="search" placeholder="Search champions">
            </label>
            <p aria-live="polite">Selected <strong>{{ selectedName }}</strong></p>
          </div>
          <ul v-if="filteredChampions.length" class="champion-select__grid">
            <li v-for="[id, name] in filteredChampions" :key="id">
              <lol-champion-portrait
                :champion="id"
                :url="portrait(id)"
                :aria-label="name"
                :title="name"
                :is-active="id === selected"
                @click="selected = id"
              ></lol-champion-portrait>
              <span>{{ name }}</span>
            </li>
          </ul>
          <p v-else>No champions match your search.</p>
        </section>
        <pre>
          <code class="html">{{sample.basic}}</code>
        </pre>

        <h2>Custom portrait</h2>
        <p>You can also use your own image by setting <code>url</code>.</p>
        <div class="sample">
          <lol-champion-portrait :url="portrait('Vi')" aria-label="Vi"></lol-champion-portrait>
          <lol-champion-portrait :url="portrait('Poppy')" aria-label="Poppy"></lol-champion-portrait>
          <lol-champion-portrait :url="portrait('Nidalee')" aria-label="Nidalee"></lol-champion-portrait>
        </div>
        <pre>
          <code class="html">{{sample.url}}</code>
        </pre>

        <h2>Size</h2>
        <p>Choose <code>small</code>, <code>middle</code> (default), or <code>large</code>.</p>
        <div class="sample">
          <lol-champion-portrait champion="Lucian" :url="portrait('Lucian')" size="small"></lol-champion-portrait>
          <lol-champion-portrait champion="Lucian" :url="portrait('Lucian')" size="middle"></lol-champion-portrait>
          <lol-champion-portrait champion="Lucian" :url="portrait('Lucian')" size="large"></lol-champion-portrait>
        </div>
        <pre>
          <code class="html">{{sample.size}}</code>
        </pre>

        <h2>Active</h2>
        <p>Use <code>is-active</code> to mark the selected portrait.</p>
        <div class="sample">
          <lol-champion-portrait champion="JarvanIV" :url="portrait('JarvanIV')" :is-active="false"></lol-champion-portrait>
          <lol-champion-portrait style="margin-left: 14px;" champion="JarvanIV" :url="portrait('JarvanIV')" :is-active="true"></lol-champion-portrait>
        </div>
        <pre>
          <code class="html">{{sample.active}}</code>
        </pre>

        <!--Properties-->
        <h2>Properties</h2>
        <table>
          <thead>
          <tr> <th>Property</th> <th>Description</th> <th>Type</th> <th>Default</th> </tr>
          </thead>
          <tbody>
          <tr>
            <td>champion</td><td>Data Dragon champion ID, such as <code>MonkeyKing</code> for Wukong</td><td>String</td><td>-</td>
          </tr>
          <tr>
            <td>url</td><td>Custom portrait URL</td><td>String</td><td>-</td>
          </tr>
          <tr>
            <td>size</td><td>Set size</td><td>String</td><td>"middle"</td>
          </tr>
          <tr>
            <td>is-active</td><td>Define if it's active</td><td>Boolean</td><td>false</td>
          </tr>
          </tbody>
        </table>
      </template>
    </doc-post>
  </div>
</template>

<script>
  import LeagueUI from 'league-ui'
  import sample from "../../assets/samples/championPortrait"
  import champions, { patch } from "../../assets/samples/champions"

  export default {
    name: "DocChampionPortrait",
    data() {
      return {
        sample,
        portraitAvailable: Boolean(LeagueUI.Components.LolChampionPortrait),
        selected: 'Nidalee',
        query: ''
      }
    },
    computed: {
      selectedName() {
        return champions.find(([id]) => id === this.selected)[1]
      },
      filteredChampions() {
        const query = this.query.toLowerCase()
        return champions.filter(([id, name]) =>
          id.toLowerCase().includes(query) || name.toLowerCase().includes(query))
      }
    },
    methods: {
      portrait(id) {
        return `https://ddragon.leagueoflegends.com/cdn/${patch}/img/champion/${id}.png`
      }
    }
  }
</script>

<style lang="scss" scoped>
  .champion-select {
    padding: clamp(0.75rem, 3vw, 1.5rem);
    border: 1px solid #695738;
    background: radial-gradient(ellipse at top left, #1d2a36, #0a1119 68%);
    color: #f0e6d2;

    &__controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1.5rem;
      align-items: end;
      justify-content: space-between;
      margin-bottom: 1rem;

      label {
        display: grid;
        gap: 0.25rem;
        width: min(100%, 19rem);
      }

      input {
        width: 100%;
        padding: 0.5rem 0.75rem;
        border: 1px solid #806b46;
        background: #080e15;
        color: inherit;
        font: inherit;
      }
    }

    &__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
      gap: 0.75rem 0.5rem;
      max-height: 26rem;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #806b46 #0a1119;
      margin: 0;
      padding: 5px;
      list-style: none;

      li {
        display: grid;
        grid-template-rows: auto 1fr;
        justify-items: center;
        align-items: start;
        gap: 0.25rem;
        margin: 0;
        font-size: 0.75rem;
        text-align: center;
        line-height: 1.25;
      }
    }
  }
</style>
