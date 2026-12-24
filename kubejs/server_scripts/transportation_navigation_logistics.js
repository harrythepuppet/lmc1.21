ServerEvents.recipes(event => {
    event.remove({ id: 'minecraft:lodestone' }),

    event.remove({ id: 'minecraft:compass' }),
    event.shaped('minecraft:compass', [// arg 1: output
    ' N ', 
    'NDN', // arg 2: the shape (array of strings)
    ' I '  
  ], {
    I: 'minecraft:iron_ingot', 
    N: 'minecraft:iron_nugget',  //arg 3: the mapping object
    D: 'minecraft:redstone'   
  }
),
event.remove({ id: 'minecraft:clock' }),
    event.shaped('minecraft:clock', [// arg 1: output
    ' N ', 
    'NDN', // arg 2: the shape (array of strings)
    ' I '  
  ], {
    I: 'minecraft:gold_ingot', 
    N: 'minecraft:gold_nugget',  //arg 3: the mapping object
    D: 'minecraft:redstone'   
  }
),
    event.remove({ id: 'spelunkery:depth_gauge' }),
    event.shaped('spelunkery:depth_gauge', [// arg 1: output
    ' N ', 
    'NDN', // arg 2: the shape (array of strings)
    ' I '  
  ], {
    I: 'minecraft:copper_ingot', 
    N: 'spelunkery:copper_nugget',  //arg 3: the mapping object
    D: 'minecraft:redstone'   
  }
),
event.remove({ id: 'minecraft:bundle' }),
event.shapeless('minecraft:bundle',[
    'minecraft:rabbit_hide',
    'minecraft:string'
]),
event.shaped(Item.of('minecraft:map', 2), [// arg 1: output
    'PMP', 
    'PIP', // arg 2: the shape (array of strings)
    'PPP'  
  ], {
    P: 'minecraft:paper', 
    I: 'minecraft:ink_sac',  //arg 3: the mapping object
    M: 'minecraft:map'   
  })
//if (Platform.isLoaded('sereneseasons')) event.shaped(Item.of('sereneseasons:calendar', 2), [// arg 1: output
event.shaped(Item.of('coordinatedspelunkery:calendar', 2), [
    'PCP', 
    'PIP', // arg 2: the shape (array of strings)
    'PPP'  
  ], {
    P: 'minecraft:paper', 
    I: 'minecraft:ink_sac',  //arg 3: the mapping object
    C: 'coordinatedspelunkery:calendar'   
  })

event.shaped(Item.of('minecraft:saddle'), [// arg 1: output
    'LLL', 
    'R R', // arg 2: the shape (array of strings)
    'N N'  
  ], {
    L: 'minecraft:leather', 
    R: 'farmersdelight:rope',  //arg 3: the mapping object
    N: 'minecraft:iron_nugget'   
  }),
event.replaceInput(
    {output: 'modernminecarts:rail_crossing'}, // filter recipes (empty = all)
    'minecraft:iron_ingot', // old ingredient
    'minecraft:iron_nugget' // new ingredient
    ),
event.replaceInput(
    {output: 'minecraft:rail'}, // filter recipes (empty = all)
    'minecraft:iron_ingot', // old ingredient
    'minecraft:iron_nugget' // new ingredient
    ),
event.remove({ id: 'minecraft:powered_rail' }),
event.shaped(Item.of('minecraft:powered_rail'), [// arg 1: output
    ' D ', 
    'NRN', // arg 2: the shape (array of strings) 
  ], {
    D: 'minecraft:redstone', 
    R: 'minecraft:rail',  //arg 3: the mapping object
    N: 'minecraft:gold_nugget'   
  }),
event.remove({ id: 'minecraft:activator_rail' }),
event.shaped(Item.of('minecraft:activator_rail', 2), [// arg 1: output
    ' D ', 
    'NRN', // arg 2: the shape (array of strings) 
  ], {
    D: 'minecraft:redstone_torch', 
    R: 'minecraft:redstone',  //arg 3: the mapping object
    N: 'minecraft:rail'   
  }),
event.remove({ id: 'minecraft:detector_rail' }),
event.shaped(Item.of('minecraft:detector_rail', 2), [// arg 1: output
    ' D ', 
    'NRN', // arg 2: the shape (array of strings) 
  ], {
    D: 'minecraft:stone_pressure_plate', 
    R: 'minecraft:redstone',  //arg 3: the mapping object
    N: 'minecraft:rail'   
  }),
event.remove({ id: 'modernminecarts:powered_detector_rail' }),
event.shaped(Item.of('modernminecarts:powered_detector_rail'), [// arg 1: output
    ' D ', 
    'NRN', // arg 2: the shape (array of strings) 
  ], {
    D: 'minecraft:quartz', 
    R: 'minecraft:detector_rail',  //arg 3: the mapping object
    N: 'minecraft:gold_nugget'   
  }),
event.remove({ id: 'modernminecarts:copper_rail' }),
event.shaped(Item.of('modernminecarts:copper_rail', 2), [// arg 1: output
    ' D ', 
    'NRN', // arg 2: the shape (array of strings) 
  ], {
    D: 'minecraft:copper_ingot', 
    R: 'minecraft:redstone',  //arg 3: the mapping object
    N: 'minecraft:powered_rail'   
  }),
event.remove({ id: 'minecraft:ender_chest' }),
/*event.shaped('minecraft:ender_chest', [// arg 1: output ENDER CHEST!!!
    'FOF', 
    'OEO',
    'FOF' // arg 2: the shape (array of strings) 
  ], {
    F: 'minecraft:obsidian', 
    E: 'minecraft:ender_eye',  //arg 3: the mapping object
    O: 'minecraft:obsidian'   
  }),*/
event.remove({ id: 'minecraft:recovery_compass' }),
event.shaped(Item.of('minecraft:recovery_compass'), [// arg 1: output
    ' E ', 
    'ERE',
    ' M ', // arg 2: the shape (array of strings) 
  ], {
    E: 'minecraft:echo_shard', 
    R: 'minecraft:redstone',  //arg 3: the mapping object
    M: 'spelunkery:raw_magnetite'   
  }),
event.remove({ id: 'toffys_hooks:grappling_hook' }),
event.remove({ id: 'toffys_hooks:climbing_hook' }),
event.remove({ id: 'toffys_hooks:ice_skates' })
})