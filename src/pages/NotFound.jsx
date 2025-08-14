import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFound(){ return (<div className="text-center space-y-3 py-20"><h1 className="text-3xl font-bold">404</h1><p className="text-gray-500">The page you are looking for does not exist.</p><Link className="underline" to="/dashboard">Back to Dashboard</Link></div>) }
