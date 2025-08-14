import React from 'react';
import Input from '../UI/Input';

interface ButtonStyle {
  backgroundColor: string;
  textColor: string;
  borderRadius: string;
  fontSize: string;
  padding: string;
  border?: string;
  shadow?: string;
}

interface ButtonStyleEditorProps {
  buttonStyle: ButtonStyle;
  onChange: (style: ButtonStyle) => void;
  className?: string;
}

const ButtonStyleEditor: React.FC<ButtonStyleEditorProps> = ({
  buttonStyle,
  onChange,
  className = ''
}) => {
  const handleStyleChange = (field: keyof ButtonStyle, value: string) => {
    onChange({
      ...buttonStyle,
      [field]: value
    });
  };

  const borderRadiusOptions = [
    { value: '0px', label: 'Quadrado' },
    { value: '4px', label: 'Levemente arredondado' },
    { value: '8px', label: 'Arredondado' },
    { value: '12px', label: 'Muito arredondado' },
    { value: '25px', label: 'Pílula' },
    { value: '50%', label: 'Circular' }
  ];

  const fontSizeOptions = [
    { value: '12px', label: 'Pequeno' },
    { value: '14px', label: 'Normal' },
    { value: '16px', label: 'Médio' },
    { value: '18px', label: 'Grande' },
    { value: '20px', label: 'Muito Grande' }
  ];

  const paddingOptions = [
    { value: '8px 16px', label: 'Compacto' },
    { value: '12px 24px', label: 'Normal' },
    { value: '16px 32px', label: 'Espaçoso' },
    { value: '20px 40px', label: 'Muito Espaçoso' }
  ];

  return (
    <div className={className}>
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Estilo dos Botões
      </h3>
      
      <div className="space-y-4">
        {/* Cores */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Cor de Fundo do Botão"
            type="color"
            value={buttonStyle.backgroundColor}
            onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
          />
          
          <Input
            label="Cor do Texto do Botão"
            type="color"
            value={buttonStyle.textColor}
            onChange={(e) => handleStyleChange('textColor', e.target.value)}
          />
        </div>

        {/* Border Radius */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Formato dos Cantos
          </label>
          <select
            className="input"
            value={buttonStyle.borderRadius}
            onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
          >
            {borderRadiusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Font Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tamanho da Fonte
          </label>
          <select
            className="input"
            value={buttonStyle.fontSize}
            onChange={(e) => handleStyleChange('fontSize', e.target.value)}
          >
            {fontSizeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Padding */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Espaçamento Interno
          </label>
          <select
            className="input"
            value={buttonStyle.padding}
            onChange={(e) => handleStyleChange('padding', e.target.value)}
          >
            {paddingOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Border */}
        <Input
          label="Borda (opcional)"
          value={buttonStyle.border || ''}
          onChange={(e) => handleStyleChange('border', e.target.value)}
          placeholder="Ex: 2px solid #000000"
          helperText="Formato: largura estilo cor (ex: 2px solid #000000)"
        />

        {/* Shadow */}
        <Input
          label="Sombra (opcional)"
          value={buttonStyle.shadow || ''}
          onChange={(e) => handleStyleChange('shadow', e.target.value)}
          placeholder="Ex: 0 4px 14px 0 rgba(0, 0, 0, 0.1)"
          helperText="CSS box-shadow (ex: 0 4px 14px 0 rgba(0, 0, 0, 0.1))"
        />

        {/* Preview */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pré-visualização
          </label>
          <div className="p-4 bg-gray-50 rounded-lg">
            <button
              type="button"
              className="transition-all"
              style={{
                backgroundColor: buttonStyle.backgroundColor,
                color: buttonStyle.textColor,
                borderRadius: buttonStyle.borderRadius,
                fontSize: buttonStyle.fontSize,
                padding: buttonStyle.padding,
                border: buttonStyle.border || 'none',
                boxShadow: buttonStyle.shadow || 'none',
                cursor: 'pointer'
              }}
            >
              Exemplo de Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonStyleEditor;