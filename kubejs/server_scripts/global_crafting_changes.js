ServerEvents.recipes(event => {
    event.replaceInput(
        {}, // filter recipes (empty = all)
        '#forge:rods/wooden', // old ingredient
        'minecraft:stick' // new ingredient
    ),
    event.replaceInput(
        { output: /another_furniture:\S+/ }, // filter recipes (empty = all)
        'minecraft:torch', // old ingredient
        'minecraft:redstone_lamp' // new ingredient
    ),
    event.replaceInput(
        {output: 'spelunkery:rope_ladder'}, // filter recipes (empty = all)
        'spelunkery:tangle_roots', // old ingredient
        'farmersdelight:rope' // new ingredient
    ),
    event.replaceInput(
        {output: 'spawn:crab_boil_block'}, // filter recipes (empty = all)
        'farmersdelight:bacon', // old ingredient
        'naturalist:crab_meat' // new ingredient
    ),
    event.replaceInput(
        {output: 'spelunkery:compression_blast_miner'}, // filter recipes (empty = all)
        'minecraft:iron_block', // old ingredient
        'bosses_of_mass_destruction:obsidian_heart' // new ingredient
    ),
/*    event.replaceInput(
        {input: 'minecraft:heart_of_the_sea'},
        'minecraft:heart_of_the_sea',
        'endrem:exotic_eye'
    )
    event.replaceOutput(
        {output: 'minecraft:heart_of_the_sea'},
        'minecraft:heart_of_the_sea',
        'endrem:exotic_eye'
    ),
    event.replaceInput(
        {}, // filter recipes (empty = all)
        'rubinated_nether:molten_ruby', // old ingredient
        'rubinated_nether:ruby' // new ingredient
    ),
    event.replaceInput(
        {}, // filter recipes (empty = all)
        'rubinated_nether:molten_ruby_nugget', // old ingredient
        'rubinated_nether:ruby_shard' // new ingredient
    ),
        event.replaceInput(
        {}, // filter recipes (empty = all)
        '#rubinated_nether:ruby_glass_pane_tag', // old ingredient
        'rubinated_nether:ruby' // new ingredient
    ),
    event.remove({ id: 'rubinated_nether:ruby_lantern' }),
    event.remove({ id: 'bosses_of_mass_destruction:void_lily' }),*/
    event.remove({ output: 'minecraft:arrow' }),
    event.replaceInput(                                                                                 // ECHOVOIDS
        {output: 'naturalist:plush_bear'}, // filter recipes (empty = all)
        'minecraft:string', // old ingredient
        'naturalist:fur' // new ingredient
    )
})

/*,
ServerEvents.tags('item', event => {
    event.add('straws', [
        'farmersdelight:straw',
        'spelunkery:tangle_roots' // IS NOT NEEDED BY DESIGHN OF ROOTS
    ])*/