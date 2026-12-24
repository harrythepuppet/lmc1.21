// Mobs removed from the game.
// Add one ID per line, in quotes, with a comma: 'modid:mob_name',
const REMOVED_MOBS = [
    'spawn:stickbug',
    'naturalist:snail',
    'naturalist:jungle_scorpion',
    'naturalist:desert_scorpion',
]

// Stops natural and spawner spawns before they happen
EntityEvents.checkSpawn(event => {
    if (REMOVED_MOBS.includes(`${event.entity.type}`)) event.cancel()
})

// Catches everything else (structures, chunk generation, eggs, /summon)
// and removes already existing ones when their chunk loads
EntityEvents.spawned(event => {
    if (REMOVED_MOBS.includes(`${event.entity.type}`)) event.cancel()
})
