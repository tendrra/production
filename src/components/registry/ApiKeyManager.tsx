'use client'
import { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Switch } from '../ui/switch';
import { Table } from '../ui/table';

// Mock data for API keys
const initialKeys = [
  {
    id: '1',
    name: 'tendrra',
    created: 'May 27, 09:10 PM',
    usage: 0,
    logging: true,
  },
];

export default function ApiKeyManager() {
  const [apiKeys, setApiKeys] = useState(initialKeys);
  const [showDialog, setShowDialog] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');

  const handleCreate = () => {
    if (!newKeyName) return;
    setApiKeys([
      ...apiKeys,
      {
        id: Date.now().toString(),
        name: newKeyName,
        created: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true }),
        usage: 0,
        logging: true,
      },
    ]);
    setNewKeyName('');
    setShowDialog(false);
  };

  const handleDelete = (id: string) => {
    setApiKeys(apiKeys.filter(key => key.id !== id));
  };

  const handleToggleLogging = (id: string) => {
    setApiKeys(apiKeys.map(key => key.id === id ? { ...key, logging: !key.logging } : key));
  };

  return (
    <div className="bg-[#181C23] p-8 rounded-xl shadow-lg text-white min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">API Keys</h2>
        <Button onClick={() => setShowDialog(true)} className="bg-blue-600 hover:bg-blue-700">+ Create API Key</Button>
      </div>
      <Table>
        <thead>
          <tr className="bg-[#23272F]">
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Created</th>
            <th className="py-2 px-4 text-left">Usage</th>
            <th className="py-2 px-4 text-left">Logging</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {apiKeys.map(key => (
            <tr key={key.id} className="border-b border-[#23272F]">
              <td className="py-2 px-4">{key.name}</td>
              <td className="py-2 px-4">{key.created}</td>
              <td className="py-2 px-4">${key.usage.toFixed(2)}</td>
              <td className="py-2 px-4">
                <Switch checked={key.logging} onCheckedChange={() => handleToggleLogging(key.id)} />
              </td>
              <td className="py-2 px-4 flex gap-2">
                <Button size="sm" variant="outline">Configure</Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(key.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <div className="bg-[#181C23] p-6 rounded-lg shadow-lg min-w-[350px]">
          <h3 className="text-lg font-semibold mb-4">Create API Key</h3>
          <input
            className="w-full p-2 mt-4 mb-4 rounded bg-[#23272F] text-white border border-[#2D313A]"
            placeholder="Key name"
            value={newKeyName}
            onChange={e => setNewKeyName(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={!newKeyName} className="bg-blue-600 hover:bg-blue-700">Create</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
} 