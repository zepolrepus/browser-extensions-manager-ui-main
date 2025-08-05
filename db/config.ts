import { defineDb, defineTable, column} from 'astro:db';

const Extension = defineTable({
  columns: {
    id: column.number({primaryKey : true}),
    name: column.text(),
    logo: column.text(),
    description: column.text(),
    isActive: column.boolean({default: true}),
    isRemoved: column.boolean({default: false})
  }
})


export default defineDb({
  tables: { Extension },
});
