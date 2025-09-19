// Mock AI service - In production, this would connect to OpenAI API
// Due to WebContainer limitations, we'll simulate the AI responses

export const generatePrototype = async (input, inputType) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Mock prototype generation
  const mockPrototype = {
    url: generateMockPrototypeUrl(input, inputType),
    elements: extractMockElements(input, inputType),
    interactions: generateMockInteractions(input, inputType)
  }

  return mockPrototype
}

export const generateCode = async (input, inputType, elementName, framework) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Generate mock code based on element and framework
  const code = generateMockCode(elementName, framework)
  
  return {
    code,
    framework,
    elementName,
    dependencies: getMockDependencies(framework)
  }
}

const generateMockPrototypeUrl = (input, inputType) => {
  // In production, this would return an actual prototype URL
  return `https://protospark-prototype-${Date.now()}.vercel.app`
}

const extractMockElements = (input, inputType) => {
  // Mock element extraction
  return [
    { type: 'header', position: { x: 0, y: 0, width: '100%', height: '80px' } },
    { type: 'button', position: { x: '50%', y: '200px', width: '200px', height: '44px' } },
    { type: 'form', position: { x: '50%', y: '300px', width: '400px', height: '300px' } }
  ]
}

const generateMockInteractions = (input, inputType) => {
  return [
    { element: 'button', action: 'click', target: 'form' },
    { element: 'form', action: 'submit', target: 'success-page' }
  ]
}

const generateMockCode = (elementName, framework) => {
  const codeTemplates = {
    react: {
      Button: `import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', onClick, ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500',
    accent: 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500'
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={\`\${baseClasses} \${variants[variant]} \${sizes[size]}\`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;`,

      'Input Field': `import React from 'react';

const InputField = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  error,
  required = false,
  ...props 
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={\`
          w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          \${error ? 'border-red-500' : ''}
        \`}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default InputField;`,

      Card: `import React from 'react';

const Card = ({ children, className = '', padding = 'md', shadow = true }) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div 
      className={\`
        bg-white rounded-lg border border-gray-200
        \${shadow ? 'shadow-sm hover:shadow-md' : ''}
        \${paddingClasses[padding]}
        \${className}
        transition-shadow duration-200
      \`}
    >
      {children}
    </div>
  );
};

export default Card;`
    },

    html: {
      Button: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Button Component</title>
    <style>
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 24px;
            font-size: 16px;
            font-weight: 500;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s ease;
            text-decoration: none;
        }
        
        .btn-primary {
            background-color: #3b82f6;
            color: white;
        }
        
        .btn-primary:hover {
            background-color: #2563eb;
            transform: translateY(-1px);
        }
        
        .btn-secondary {
            background-color: #e5e7eb;
            color: #374151;
        }
        
        .btn-secondary:hover {
            background-color: #d1d5db;
        }
    </style>
</head>
<body>
    <button class="btn btn-primary">Primary Button</button>
    <button class="btn btn-secondary">Secondary Button</button>
</body>
</html>`,

      'Input Field': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Input Field Component</title>
    <style>
        .form-group {
            margin-bottom: 16px;
        }
        
        .form-label {
            display: block;
            margin-bottom: 4px;
            font-size: 14px;
            font-weight: 500;
            color: #374151;
        }
        
        .form-input {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 16px;
            transition: border-color 0.2s ease;
        }
        
        .form-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .form-input.error {
            border-color: #ef4444;
        }
        
        .error-message {
            margin-top: 4px;
            font-size: 14px;
            color: #ef4444;
        }
    </style>
</head>
<body>
    <div class="form-group">
        <label class="form-label" for="email">Email Address</label>
        <input class="form-input" type="email" id="email" placeholder="Enter your email">
    </div>
</body>
</html>`
    }
  }

  // Get the appropriate template
  const frameworkTemplates = codeTemplates[framework] || codeTemplates.react
  return frameworkTemplates[elementName] || frameworkTemplates.Button
}

const getMockDependencies = (framework) => {
  const dependencies = {
    react: ['react'],
    vue: ['vue'],
    html: [],
    tailwind: ['react', 'tailwindcss']
  }
  
  return dependencies[framework] || []
}

// Uncomment this section if you want to use real OpenAI API (requires API key)
/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generatePrototype = async (input, inputType) => {
  try {
    const prompt = inputType === 'file' 
      ? `Analyze this UI design and create an interactive prototype structure`
      : `Create an interactive prototype based on this description: ${input}`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a UI/UX expert that converts designs into interactive prototypes."
        },
        {
          role: "user", 
          content: prompt
        }
      ],
    });

    // Process the AI response and return prototype data
    return processPrototypeResponse(completion.choices[0].message.content);
  } catch (error) {
    console.error('Error generating prototype:', error);
    throw error;
  }
};
*/