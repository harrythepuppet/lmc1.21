// kubejs/startup_scripts/creative_tabs.js
// Creative tab edits (NeoForge 1.21.1 / KubeJS 7). Needs a full game restart.
// Groups (Knives, Longswords, Arrows, Gliders, Clams...) live in config/inventory_item_groups.json.
//
// Notes from testing:
// - Item lookups run INSIDE the tab events: when this file loads, modded items are not registered yet.
// - Adding an item that is already in a tab throws and aborts the rest of that handler,
//   so every add/remove is wrapped on its own.

const CT_ITEMS = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM

// Registered item IDs matching a RegExp (called inside events only).
function ctIds(re) {
  let out = []
  let keys = CT_ITEMS.keySet().toArray()
  for (let i = 0; i < keys.length; i++) {
    let id = String(keys[i])
    if (re.test(id)) out.push(id)
  }
  return out
}

function ctAdd(event, ids, tab) {
  let added = 0
  ids.forEach(id => {
    if (!CT_ITEMS.containsKey(id)) { console.warn('creative_tabs: unknown item ' + id); return }
    try { event.add(id); added++ } catch (e) { console.info('creative_tabs: skip ' + id + ' (' + e.message + ')') }
  })
  console.info('creative_tabs: ' + tab + ' +' + added + '/' + ids.length)
}

function ctRemove(event, ids) {
  ids.forEach(id => {
    try { event.remove(id) } catch (e) { /* not in this tab */ }
  })
}

const CT_EYES = ['minecraft:ender_eye'].concat(
  ['ruined', 'golden', 'ancient', 'dark', 'withered', 'gusty', 'wealthy', 'sandy'].map(e => 'epfragments73:' + e + '_eye')
)

const CT_GLIDERS = ['hang_glider'].concat(
  'white light_gray gray black brown red orange yellow lime green light_blue cyan blue purple magenta pink'
    .split(' ').map(c => c + '_hang_glider')
).map(id => 'wan_ancient_beasts:' + id)

const CT_ARROWS = [
  'minecraft:arrow', 'natures_spirit:cheese_arrow', 'fletching-expanded:iron_arrow',
  'fletching-expanded:frost_arrow', 'fletching-expanded:flame_arrow', 'minecraft:spectral_arrow',
  'fletching-expanded:amethyst_arrow', 'fletching-expanded:echo_arrow', 'fletching-expanded:slime_arrow',
  'fletching-expanded:phantom_arrow', 'fletching-expanded:homing_arrow'
]

const CT_CLAMS = ['yellow', 'purple', 'red', 'white'].map(c => 'spawn:clam_case_' + c)

function ctKnives() {
  return ctIds(/^fight_club:.*dagger$/)
    .concat(ctIds(/^farmersdelight:.*_knife$/), ctIds(/^firststeps:.*_knife$/))
}

// Tools and Utilities: eyes + hang gliders
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
  ctAdd(event, CT_EYES, 'tools eyes')
  ctAdd(event, CT_GLIDERS, 'tools gliders')
  ctAdd(event, ['spawn:baby_seal_bucket', 'spawn:baby_flukeshroom_bucket', 'spawn:baby_sea_cow_bucket'], 'tools baby buckets')
})

// Hang gliders out of Wan's Ancient Beasts' own tab
StartupEvents.modifyCreativeTab('wan_ancient_beasts:wan_ancient_beasts', event => {
  ctRemove(event, CT_GLIDERS)
})

// Combat: knives/daggers + arrows
StartupEvents.modifyCreativeTab('minecraft:combat', event => {
  let k = ctKnives()
  console.info('creative_tabs: knives found: ' + k.join(', '))
  ctAdd(event, k, 'combat knives')
  ctAdd(event, CT_ARROWS, 'combat arrows')
})

// Hide the Fight Club tab by emptying it
StartupEvents.modifyCreativeTab('fight_club:combat', event => {
  ctRemove(event, ctIds(/^fight_club:/))
})

// Clams: Colored Blocks -> Natural Blocks
StartupEvents.modifyCreativeTab('minecraft:colored_blocks', event => {
  ctRemove(event, CT_CLAMS)
})
StartupEvents.modifyCreativeTab('minecraft:natural_blocks', event => {
  ctAdd(event, CT_CLAMS, 'natural clams')
})

// Functional Blocks: remove eyes and clam cases, make sure portal frames are there
const CT_FRAMES = ['minecraft:end_portal_frame'].concat(
  ['sandy', 'wealthy', 'gusty', 'withered', 'dark', 'ancient', 'golden', 'ruined'].map(e => 'epfragments73:' + e + '_end_portal_frame')
)
StartupEvents.modifyCreativeTab('minecraft:functional_blocks', event => {
  ctRemove(event, CT_EYES.concat(CT_CLAMS))
  ctAdd(event, CT_FRAMES, 'functional portal frames')
})

// Wan's Ancient Beasts pottery sherds -> Ingredients (the default "pottery_sherds" group picks them up)
const CT_SHERDS = ['jaw', 'spike', 'stroll', 'beak', 'fall', 'fossil', 'tide'].map(s => 'wan_ancient_beasts:' + s + '_pottery_sherd')
StartupEvents.modifyCreativeTab('minecraft:ingredients', event => {
  ctAdd(event, CT_SHERDS, 'ingredients sherds')
})
StartupEvents.modifyCreativeTab('wan_ancient_beasts:wan_ancient_beasts', event => {
  ctRemove(event, CT_SHERDS)
})

// Cushion Wool: cushions -> Colored Blocks, Shelf Mushroom -> Natural Blocks, hide its own tab
const CT_COLORS = 'white light_gray gray black brown red orange yellow lime green cyan light_blue blue purple magenta pink'.split(' ')
const CT_CUSHIONS = CT_COLORS.map(c => 'cushionwool:' + c + '_cushion')
StartupEvents.modifyCreativeTab('minecraft:colored_blocks', event => {
  // place right after the vanilla beds instead of at the very end of the tab
  try {
    event.addAfter('minecraft:pink_bed', CT_CUSHIONS)
    console.info('creative_tabs: colored cushions placed after pink_bed')
  } catch (e) {
    console.info('creative_tabs: addAfter failed (' + e.message + '), appending')
    ctAdd(event, CT_CUSHIONS, 'colored cushions')
  }
})
StartupEvents.modifyCreativeTab('minecraft:natural_blocks', event => {
  ctAdd(event, ['cushionwool:shelf_mushroom'], 'natural shelf mushroom')
})
StartupEvents.modifyCreativeTab('cushionwool:cushionwool', event => {
  ctRemove(event, ctIds(/^cushionwool:/))
})

// Nature's Spirit tab: remove kaolin, chalk and paper lanterns (they stay in Colored Blocks)
StartupEvents.modifyCreativeTab('natures_spirit:ns_item_group', event => {
  let ids = ctIds(/^natures_spirit:([a-z_]+_)?(kaolin|chalk|paper_lantern)(_.*)?$/)
    .filter(id => id.indexOf('bleached') === -1 && id.indexOf('chalk_powder') === -1)
  console.info('creative_tabs: removing ' + ids.length + ' kaolin/chalk/lantern items from Nature\'s Spirit tab')
  ctRemove(event, ids)
})

// Variants & Ventures: spawn eggs into Spawn Eggs (skipped if already there), then hide its own tab
const CT_VV_EGGS = ['verdant', 'murk', 'gelid', 'thicket'].map(n => 'variantsandventures:' + n + '_spawn_egg')
StartupEvents.modifyCreativeTab('minecraft:spawn_eggs', event => {
  ctAdd(event, CT_VV_EGGS, 'spawn eggs variants&ventures')
})
StartupEvents.modifyCreativeTab('variantsandventures:main_tab', event => {
  ctRemove(event, ctIds(/^variantsandventures:/))
})

// Takes a Pillage + Ancestral spawn eggs -> Spawn Eggs, out of their own tabs
const CT_TAP_EGGS = ['archer', 'skirmisher', 'legioner'].map(n => 'takesapillage:' + n + '_spawn_egg')
const CT_ANC_EGGS = ['ancestral:bandit_spawn_egg']
StartupEvents.modifyCreativeTab('minecraft:spawn_eggs', event => {
  ctAdd(event, CT_TAP_EGGS.concat(CT_ANC_EGGS), 'spawn eggs pillage+ancestral')
})
// Hide the whole Takes a Pillage tab; its other items go to their vanilla tabs first
StartupEvents.modifyCreativeTab('minecraft:spawn_eggs', event => {
  ctAdd(event, ['takesapillage:clay_golem_spawn_egg'], 'spawn eggs clay golem')
})
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
  ctAdd(event, ['takesapillage:ravager_horn', 'takesapillage:music_disc_bastille_blues'], 'tools pillage horn+disc')
})
StartupEvents.modifyCreativeTab('takesapillage:main_tab', event => {
  ctRemove(event, ctIds(/^takesapillage:/))
})
StartupEvents.modifyCreativeTab('ancestral:ancestral', event => {
  ctRemove(event, CT_ANC_EGGS)
})
