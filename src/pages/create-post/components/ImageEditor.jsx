import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImageEditor = ({ selectedMedia, currentMediaIndex, onMediaUpdate }) => {
  const [activeTab, setActiveTab] = useState('filters');
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0,
    grayscale: 0
  });
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [cropMode, setCropMode] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('original');

  const canvasRef = useRef(null);
  const currentMedia = selectedMedia[currentMediaIndex];

  const filterPresets = [
    { id: 'none', name: 'Original', style: {} },
    { id: 'vintage', name: 'Vintage', style: { sepia: 30, contrast: 110, brightness: 90 } },
    { id: 'bw', name: 'B&W', style: { grayscale: 100, contrast: 120 } },
    { id: 'warm', name: 'Warm', style: { brightness: 110, saturation: 120, sepia: 10 } },
    { id: 'cool', name: 'Cool', style: { brightness: 95, saturation: 110, contrast: 105 } },
    { id: 'dramatic', name: 'Dramatic', style: { contrast: 140, brightness: 85, saturation: 130 } },
    { id: 'soft', name: 'Soft', style: { blur: 1, brightness: 105, saturation: 90 } },
    { id: 'vivid', name: 'Vivid', style: { saturation: 150, contrast: 120, brightness: 105 } }
  ];

  const aspectRatios = [
    { id: 'original', name: 'Original', ratio: null },
    { id: 'square', name: '1:1', ratio: 1 },
    { id: 'portrait', name: '4:5', ratio: 4/5 },
    { id: 'landscape', name: '16:9', ratio: 16/9 },
    { id: 'story', name: '9:16', ratio: 9/16 }
  ];

  const applyFilter = (filterPreset) => {
    setSelectedFilter(filterPreset.id);
    setFilters(prev => ({
      ...prev,
      ...filterPreset.style
    }));
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setSelectedFilter('custom');
  };

  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      sepia: 0,
      grayscale: 0
    });
    setSelectedFilter('none');
  };

  const getFilterStyle = () => {
    return {
      filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) blur(${filters.blur}px) sepia(${filters.sepia}%) grayscale(${filters.grayscale}%)`
    };
  };

  const tabs = [
    { id: 'filters', name: 'Filters', icon: 'Palette' },
    { id: 'adjust', name: 'Adjust', icon: 'Sliders' },
    { id: 'crop', name: 'Crop', icon: 'Crop' }
  ];

  if (!currentMedia || currentMedia.type !== 'image') {
    return (
      <div className="bg-surface rounded-2xl p-8 text-center">
        <Icon name="Image" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
        <p className="text-text-secondary">Select an image to start editing</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Image Preview */}
      <div className="bg-surface rounded-2xl overflow-hidden shadow-elevation-1">
        <div className="aspect-square relative bg-muted">
          <img
            src={currentMedia.url}
            alt="Edit preview"
            className="w-full h-full object-cover"
            style={getFilterStyle()}
          />
          {cropMode && (
            <div className="absolute inset-4 border-2 border-primary border-dashed rounded-lg pointer-events-none">
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-primary rounded-full"></div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-primary rounded-full"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-primary rounded-full"></div>
            </div>
          )}
        </div>
      </div>

      {/* Editing Tabs */}
      <div className="bg-surface rounded-2xl shadow-elevation-1 overflow-hidden">
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 transition-micro ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary border-b-2 border-primary' :'text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={tab.icon} size={18} />
              <span className="font-medium">{tab.name}</span>
            </button>
          ))}
        </div>

        <div className="p-4">
          {/* Filters Tab */}
          {activeTab === 'filters' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-semibold text-text-primary">Choose a filter</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Reset
                </Button>
              </div>
              
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {filterPresets.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => applyFilter(filter)}
                    className={`flex-shrink-0 text-center transition-micro ${
                      selectedFilter === filter.id ? 'opacity-100' : 'opacity-70 hover:opacity-90'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-xl overflow-hidden mb-2 border-2 ${
                      selectedFilter === filter.id ? 'border-primary' : 'border-transparent'
                    }`}>
                      <img
                        src={currentMedia.url}
                        alt={filter.name}
                        className="w-full h-full object-cover"
                        style={{
                          filter: filter.style.brightness ? 
                            `brightness(${filter.style.brightness || 100}%) contrast(${filter.style.contrast || 100}%) saturate(${filter.style.saturation || 100}%) blur(${filter.style.blur || 0}px) sepia(${filter.style.sepia || 0}%) grayscale(${filter.style.grayscale || 0}%)` : 
                            'none'
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-text-primary">{filter.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Adjust Tab */}
          {activeTab === 'adjust' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-semibold text-text-primary">Adjust image</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Reset
                </Button>
              </div>

              {Object.entries(filters).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-primary capitalize">
                      {key}
                    </label>
                    <span className="text-sm text-text-secondary">
                      {key === 'blur' ? `${value}px` : `${value}%`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={key === 'blur' ? 0 : key === 'brightness' || key === 'contrast' || key === 'saturation' ? 50 : 0}
                    max={key === 'blur' ? 10 : key === 'brightness' || key === 'contrast' || key === 'saturation' ? 200 : 100}
                    value={value}
                    onChange={(e) => handleFilterChange(key, parseInt(e.target.value))}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Crop Tab */}
          {activeTab === 'crop' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-semibold text-text-primary">Crop & Rotate</h4>
                <Button
                  variant={cropMode ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setCropMode(!cropMode)}
                  iconName="Crop"
                  iconPosition="left"
                >
                  {cropMode ? 'Apply' : 'Crop'}
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio.id}
                    onClick={() => setAspectRatio(ratio.id)}
                    className={`p-3 rounded-xl border-2 transition-micro ${
                      aspectRatio === ratio.id
                        ? 'border-primary bg-primary-50 text-primary' :'border-border hover:border-primary-200'
                    }`}
                  >
                    <div className="text-sm font-medium">{ratio.name}</div>
                  </button>
                ))}
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RotateCcw"
                  iconPosition="left"
                  fullWidth
                >
                  Rotate Left
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RotateCw"
                  iconPosition="left"
                  fullWidth
                >
                  Rotate Right
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;