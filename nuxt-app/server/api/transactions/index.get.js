export default defineEventHandler(() => {
    return db.prepare('SELECT * FROM transactions ORDER BY data DESC , id DESC').all()
})