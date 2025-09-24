import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  FileText, 
  Settings, 
  Play,
  Calendar,
  Clock,
  Shield,
  Network,
  CheckSquare,
  Zap,
  Eye,
  Users
} from 'lucide-react';
import type { ReportTemplate } from '../../services/reportsService';

interface ReportGeneratorProps {
  templates: ReportTemplate[];
  onGenerateReport: (templateId: string, parameters: Record<string, any>) => void;
  onCreateTemplate: () => void;
  isLoading: boolean;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  templates,
  onGenerateReport,
  onCreateTemplate,
  isLoading
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);
  const [parameters, setParameters] = useState<Record<string, any>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [scheduledRun, setScheduledRun] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  const getTypeIcon = (type: ReportTemplate['type']) => {
    switch (type) {
      case 'security':
        return <Shield className="w-5 h-5 text-red-500" />;
      case 'network':
        return <Network className="w-5 h-5 text-blue-500" />;
      case 'compliance':
        return <CheckSquare className="w-5 h-5 text-green-500" />;
      case 'performance':
        return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'audit':
        return <Eye className="w-5 h-5 text-purple-500" />;
      case 'custom':
        return <Settings className="w-5 h-5 text-gray-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTypeColor = (type: ReportTemplate['type']) => {
    switch (type) {
      case 'security':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'network':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'compliance':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'performance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'audit':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'custom':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || template.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleParameterChange = (paramName: string, value: any) => {
    setParameters(prev => ({
      ...prev,
      [paramName]: value
    }));
  };

  const handleGenerateReport = () => {
    if (!selectedTemplate) return;
    
    const reportParameters = {
      ...parameters,
      ...(scheduledRun && scheduleDate && scheduleTime ? {
        scheduledFor: `${scheduleDate}T${scheduleTime}`
      } : {})
    };
    
    onGenerateReport(selectedTemplate.id, reportParameters);
    
    // Reset form
    setSelectedTemplate(null);
    setParameters({});
    setScheduledRun(false);
    setScheduleDate('');
    setScheduleTime('');
  };

  const isFormValid = () => {
    if (!selectedTemplate) return false;
    // Check if required fields are filled
    return parameters.reportName && parameters.reportName.trim().length > 0;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Template Selection */}
      {!selectedTemplate ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Generate Report</h3>
                <p className="text-sm text-gray-500 mt-1">Choose a template to generate a new report</p>
              </div>
              <button
                onClick={onCreateTemplate}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Custom Template
              </button>
            </div>
            
            {/* Search and Filter */}
            <div className="mt-4 flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="security">Security</option>
                <option value="network">Network</option>
                <option value="compliance">Compliance</option>
                <option value="performance">Performance</option>
                <option value="audit">Audit</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setSelectedTemplate(template)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(template.type)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(template.type)}`}>
                        {template.type}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Users className="w-3 h-3" />
                      <span>Popular</span>
                    </div>
                  </div>
                  
                  <h4 className="font-medium text-gray-900 mb-2">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{template.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Quick setup</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>On-demand</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-400 mt-2">
                    Ready to generate
                  </p>
                </motion.div>
              ))}
            </div>
            
            {filteredTemplates.length === 0 && (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
                <p className="text-gray-500">Try adjusting your search or create a custom template</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Parameter Configuration */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getTypeIcon(selectedTemplate.type)}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedTemplate.name}</h3>
                  <p className="text-sm text-gray-500">{selectedTemplate.description}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTemplate(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ← Back to Templates
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-6">
              {/* Template Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <span className="ml-2 font-medium capitalize">{selectedTemplate.type}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2 font-medium">{selectedTemplate.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Template:</span>
                    <span className="ml-2 font-medium">Ready</span>
                  </div>
                </div>
              </div>

              {/* Simplified Parameters Form */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-900">Report Configuration</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Report Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={parameters.reportName || ''}
                      onChange={(e) => handleParameterChange('reportName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter report name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Date Range</label>
                    <select
                      value={parameters.dateRange || '7d'}
                      onChange={(e) => handleParameterChange('dateRange', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="1d">Last 24 hours</option>
                      <option value="7d">Last 7 days</option>
                      <option value="30d">Last 30 days</option>
                      <option value="90d">Last 90 days</option>
                      <option value="custom">Custom range</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Output Format</label>
                    <select
                      value={parameters.format || 'pdf'}
                      onChange={(e) => handleParameterChange('format', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="pdf">PDF</option>
                      <option value="csv">CSV</option>
                      <option value="xlsx">Excel</option>
                      <option value="json">JSON</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={parameters.includeCharts || false}
                        onChange={(e) => handleParameterChange('includeCharts', e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Include charts and visualizations</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Advanced Options */}
              <div className="border-t border-gray-200 pt-4">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
                >
                  <Settings className="w-4 h-4" />
                  <span>Advanced Options</span>
                </button>
                
                {showAdvanced && (
                  <div className="mt-4 space-y-4 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="scheduled"
                        checked={scheduledRun}
                        onChange={(e) => setScheduledRun(e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="scheduled" className="text-sm font-medium text-gray-700">
                        Schedule for later
                      </label>
                    </div>
                    
                    {scheduledRun && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                          <input
                            type="date"
                            value={scheduleDate}
                            onChange={(e) => setScheduleDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                          <input
                            type="time"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleGenerateReport}
                    disabled={!isFormValid() || (scheduledRun && (!scheduleDate || !scheduleTime))}
                    className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    {scheduledRun ? (
                      <>
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule Report
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Generate Report
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};