migrate((app) => {
 let collection;
 try { collection = app.findCollectionByNameOrId('inquiries'); } catch (_) {
 collection = new Collection({ name: 'inquiries', type: 'base', listRule: null, viewRule: null, createRule: '', updateRule: null, deleteRule: null, fields: [
 { name: 'name', type: 'text', required: true, max: 150 },
 { name: 'email', type: 'email', required: true },
 { name: 'message', type: 'text', required: true, min: 10, max: 5000 },
 { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
 { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }
 ] }); app.save(collection);
 }
}, (app) => { const collection = app.findCollectionByNameOrId('inquiries'); app.delete(collection); });
