import React from 'react'
import users from '../data/users.json'
import { DataTable } from '../components/DataTable'
export default function Users(){ const columns = [{ key: 'name', header: 'Name', sortable: true },{ key: 'email', header: 'Email', sortable: true },{ key: 'role', header: 'Role', sortable: true }]; return (<div className="space-y-4"><h1 className="text-2xl font-semibold">Users</h1><DataTable data={users} columns={columns} searchableKeys={['name','email','role']} pageSize={5} /></div>) }
