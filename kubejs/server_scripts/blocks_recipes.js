ServerEvents.recipes(event => {
    event.shaped(Item.of('undergroundworlds:pyramid_bricks', 4), [// arg 1: output
    'SS ', 
    'SS '  
  ], {
    S: 'minecraft:cut_sandstone'
  }
),
    event.stonecutting(
        'undergroundworlds:pyramid_bricks', // output
        'minecraft:cut_sandstone'         // input
    ),
    event.stonecutting(
        'undergroundworlds:pyramid_brick_stairs', // output
        'minecraft:cut_sandstone'         // input
    ),
    event.stonecutting(
        'undergroundworlds:pyramid_brick_wall', // output
        'minecraft:cut_sandstone'         // input
    ),
    event.stonecutting(
        Item.of('undergroundworlds:pyramid_brick_slab', 2), // output
        'minecraft:cut_sandstone'         // input
    ),
    event.shaped(Item.of('undergroundworlds:temple_bricks', 4), [// arg 1: output
    'SS ', 
    'SS '  
  ], {
    S: 'minecraft:cut_red_sandstone'
  }
),
    event.stonecutting(
        'undergroundworlds:temple_bricks', // output
        'minecraft:cut_red_sandstone'         // input
    ),
    event.stonecutting(
        'undergroundworlds:temple_brick_stairs', // output
        'minecraft:cut_red_sandstone'         // input
    ),
    event.stonecutting(
        'undergroundworlds:temple_brick_wall', // output
        'minecraft:cut_red_sandstone'         // input
    ),
    event.stonecutting(
        Item.of('undergroundworlds:temple_brick_slab', 2), // output
        'minecraft:cut_sandstone'         // input
    )
})