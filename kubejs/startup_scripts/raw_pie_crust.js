StartupEvents.registry('item', event => {
    event.create('raw_pie_crust').food(food => {
        food
            .nutrition(1)
            //.saturation(2)
            .effect('minecraft:hunger', 20, 0, 1)
    })
})