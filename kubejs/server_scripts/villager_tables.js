
ServerEvents.recipes(event => {
  event.shaped('minecraft:cartography_table', [
    'PP',
    'WW'
  ], { P: 'minecraft:paper', W: '#minecraft:planks' }).id('minecraft:cartography_table')

  event.shaped('minecraft:fletching_table', [
    'FF',
    'WW'
  ], { F: 'minecraft:flint', W: '#minecraft:planks' }).id('minecraft:fletching_table')

  event.shaped('minecraft:smithing_table', [
    'II',
    'WW'
  ], { I: 'minecraft:iron_ingot', W: '#minecraft:planks' }).id('minecraft:smithing_table')

  event.shaped('minecraft:loom', [
    'SS',
    'WW'
  ], { S: 'minecraft:string', W: '#minecraft:planks' }).id('minecraft:loom')
})