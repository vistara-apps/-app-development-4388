import React, { useState } from 'react';
import { AutomatedFlow } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { mockAutomatedFlows } from '../data/mockData';
import { Zap, Plus, Settings, Play, Pause, Edit } from 'lucide-react';
import { clsx } from 'clsx';

export const AutomationPanel: React.FC = () => {
  const [flows, setFlows] = useState<AutomatedFlow[]>(mockAutomatedFlows);
  const [showAddFlow, setShowAddFlow] = useState(false);
  const [newFlow, setNewFlow] = useState({
    name: '',
    trigger: '',
    responses: ['']
  });

  const toggleFlowStatus = (flowId: string) => {
    setFlows(prev => 
      prev.map(flow => 
        flow.flowId === flowId 
          ? { ...flow, isActive: !flow.isActive }
          : flow
      )
    );
  };

  const addResponse = () => {
    setNewFlow(prev => ({
      ...prev,
      responses: [...prev.responses, '']
    }));
  };

  const updateResponse = (index: number, value: string) => {
    setNewFlow(prev => ({
      ...prev,
      responses: prev.responses.map((response, i) => i === index ? value : response)
    }));
  };

  const createFlow = () => {
    if (newFlow.name && newFlow.trigger && newFlow.responses[0]) {
      const flow: AutomatedFlow = {
        flowId: `flow-${Date.now()}`,
        name: newFlow.name,
        trigger: newFlow.trigger,
        responses: newFlow.responses.filter(r => r.trim()),
        isActive: true
      };
      setFlows(prev => [...prev, flow]);
      setNewFlow({ name: '', trigger: '', responses: [''] });
      setShowAddFlow(false);
    }
  };

  return (
    <div className="flex-1 p-6 bg-background overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-heading text-gray-900">Automation Flows</h1>
            <p className="text-gray-600 mt-1">Set up automated responses to common customer inquiries</p>
          </div>
          <Button 
            onClick={() => setShowAddFlow(true)}
            className="flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Flow</span>
          </Button>
        </div>
      </div>

      {/* Active Flows */}
      <div className="space-y-4 mb-8">
        {flows.map((flow) => (
          <div key={flow.flowId} className="bg-surface rounded-lg shadow-card border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={clsx(
                    'w-8 h-8 rounded-lg flex items-center justify-center',
                    flow.isActive ? 'bg-green-100' : 'bg-gray-100'
                  )}>
                    <Zap className={clsx(
                      'w-4 h-4',
                      flow.isActive ? 'text-green-600' : 'text-gray-400'
                    )} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{flow.name}</h3>
                    <p className="text-sm text-gray-500">Trigger: {flow.trigger}</p>
                  </div>
                  <span className={clsx(
                    'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                    flow.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  )}>
                    {flow.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Automated Responses:</h4>
                  {flow.responses.map((response, index) => (
                    <div key={index} className="bg-gray-50 rounded-md p-3">
                      <p className="text-sm text-gray-700">"{response}"</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleFlowStatus(flow.flowId)}
                >
                  {flow.isActive ? (
                    <>
                      <Pause className="w-4 h-4 mr-1" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-1" />
                      Activate
                    </>
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Flow Modal */}
      {showAddFlow && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg shadow-modal p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Automation Flow</h2>
            
            <div className="space-y-4">
              <Input
                label="Flow Name"
                placeholder="e.g., Welcome Message"
                value={newFlow.name}
                onChange={(e) => setNewFlow(prev => ({ ...prev, name: e.target.value }))}
              />
              
              <Input
                label="Trigger"
                placeholder="e.g., new_conversation or keyword:shipping"
                value={newFlow.trigger}
                onChange={(e) => setNewFlow(prev => ({ ...prev, trigger: e.target.value }))}
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Automated Responses
                </label>
                {newFlow.responses.map((response, index) => (
                  <div key={index} className="mb-2">
                    <Input
                      placeholder={`Response ${index + 1}`}
                      value={response}
                      onChange={(e) => updateResponse(index, e.target.value)}
                    />
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addResponse}
                  className="mt-2"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Response
                </Button>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowAddFlow(false)}
              >
                Cancel
              </Button>
              <Button onClick={createFlow}>
                Create Flow
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="border-t border-gray-200 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{flows.length}</div>
            <div className="text-sm text-gray-500">Total Flows</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{flows.filter(f => f.isActive).length}</div>
            <div className="text-sm text-gray-500">Active Flows</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-700">87%</div>
            <div className="text-sm text-gray-500">Response Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};