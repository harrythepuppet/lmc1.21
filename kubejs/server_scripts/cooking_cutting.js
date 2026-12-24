ServerEvents.recipes(event => {
    event.custom({
        type: 'farmersdelight:cutting',
        ingredients: [{ item: 'minecraft:leather' }],
        tool: { tag: 'c:tools/knife' },
        result: [
            { item: { id: 'minecraft:rabbit_hide', count: 2 } },
            { item: { id: 'minecraft:rabbit_hide', count: 1 }, chance: 0.5 }
        ]
    }),
    event.remove({ output: 'farmersdelight:wheat_dough' }),
    event.remove({ id: 'farmersdelight:wheat_dough_from_water' }),

    event.recipes.shapeless('farmersdelight:wheat_dough',[
    Ingredient.of(['minecraft:wheat', 'farmersdelight:rice']),
    Ingredient.of(['minecraft:wheat', 'farmersdelight:rice']),
    'minecraft:potion[potion_contents={potion:"minecraft:water"}]'
])
    .replaceIngredient(
    'minecraft:potion',
    'minecraft:glass_bottle'
  ),
    event.replaceInput(
    { mod: 'farmersdelight' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
        event.replaceInput(
    { id: 'endersdelight:chorus_pie' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
    event.remove({ id: 'minecraft:pumpkin_pie' }),//PIES
    event.remove({ id: 'farmersdelight:pie_crust' }),
    event.remove({ id: 'naturalist:pumpkin_pie' }),

    event.shaped('kubejs:raw_pie_crust', [// arg 1: output
    'DMD', // arg 2: the shape (array of strings)
  ], {
    D: 'farmersdelight:wheat_dough', 
    M: 'farmersdelight:milk_bottle',  //arg 3: the mapping object
  }),
  //  .replaceIngredient( Item.of('farmersdelight:milk_bottle'), 'minecraft:glass_bottle' ), // bugged recipe for some reason

  event.smelting(
    'farmersdelight:pie_crust',
    'kubejs:raw_pie_crust'
  )
  .xp(0.35)
  .cookingTime(200),

  event.smoking(
    'farmersdelight:pie_crust',
    'kubejs:raw_pie_crust'
  )
  .xp(0.35)
  .cookingTime(100),

  event.custom({
    type: 'farmersdelight:cooking',
    ingredients: [
      { item: 'spawn:mucus' },
      { item: 'minecraft:dried_kelp' },
      { item: 'farmersdelight:wheat_dough' }
    ],
    result: { id: 'spawn:escargot', count: 1 },
    container: { id: 'spawn:snail_shell', count: 1 },
    experience: 30,
    cookingtime: 10,
    recipe_book_tab: 'meals'
  }),
  event.remove({ id: 'spawn:escargot' }),
  event.remove({ id: 'spawn:clam_chowder_fd' }),
  event.remove({ id: 'minecraft:cake' }),//cakes
  event.remove({ id: 'nears:cake_from_cinder_grain' }),
  event.remove({ id: 'naturalist:cake' }), //cookies
  event.remove({ id: 'minecraft:bread' }),
  event.replaceInput(
    { id: '/cookie/' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
  event.replaceInput(
    { id: '/cooking/' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
  event.replaceInput(
    { id: 'natures_spirit:pizza' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
  event.replaceInput(
    { id: 'enders_delight:strange_eclair' },
    'minecraft:wheat',
    'farmersdelight:wheat_dough'
    ),
  // RECIPES NOT RELATED TO COOKING

  event.custom({
        type: 'farmersdelight:cutting',
        ingredients: [{ item: 'spelunkery:tangle_roots' }],
        tool: { tag: 'minecraft:axes' },
        result: [
            { item: { id: 'farmersdelight:straw', count: 1 } },
            { item: { id: 'farmersdelight:straw', count: 1 }, chance: 0.25 }
        ]
    })
})
