import {
    SiReact,
    SiJavascript,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiFlutter,
    SiDart,
    SiFirebase,
    SiNodedotjs,
    SiSupabase,
    SiFigma,
    SiAdobexd,
    SiGithub,
} from 'react-icons/si';

const iconMap = {
    'react': SiReact,
    'javascript': SiJavascript,
    'html5': SiHtml5,
    'html': SiHtml5,
    'css3': SiCss3,
    'css': SiCss3,
    'tailwind': SiTailwindcss,
    'tailwindcss': SiTailwindcss,
    'tailwind css': SiTailwindcss,
    'flutter': SiFlutter,
    'dart': SiDart,
    'firebase': SiFirebase,
    'node': SiNodedotjs,
    'nodejs': SiNodedotjs,
    'node.js': SiNodedotjs,
    'supabase': SiSupabase,
    'figma': SiFigma,
    'adobe xd': SiAdobexd,
    'adobexd': SiAdobexd,
    'github': SiGithub,
};

const colorMap = {
    'react': '#61DAFB',
    'javascript': '#F7DF1E',
    'html5': '#E34F26',
    'html': '#E34F26',
    'css3': '#1572B6',
    'css': '#1572B6',
    'tailwind': '#06B6D4',
    'tailwindcss': '#06B6D4',
    'tailwind css': '#06B6D4',
    'flutter': '#02569B',
    'dart': '#0175C2',
    'firebase': '#FFCA28',
    'node': '#339933',
    'nodejs': '#339933',
    'node.js': '#339933',
    'supabase': '#3ECF8E',
    'figma': '#F24E1E',
    'adobe xd': '#FF61F6',
    'adobexd': '#FF61F6',
    'github': '#181717',
};

export const TechLogo = ({
    name,
    size = 40,
    showLabel = true,
    className = ''
}) => {
    const key = name.toLowerCase().trim();
    const Icon = iconMap[key];
    const color = colorMap[key];

    if (!Icon) {
        // Fallback for unknown tech
        return (
            <div className={`flex flex-col items-center gap-2 ${className}`}>
                <div
                    className="flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700"
                    style={{ width: size, height: size }}
                >
                    <span className="text-xs font-mono text-slate-400">
                        {name.substring(0, 2).toUpperCase()}
                    </span>
                </div>
                {showLabel && (
                    <span className="text-xs text-slate-400">{name}</span>
                )}
            </div>
        );
    }

    return (
        <div
            className={`flex flex-col items-center gap-2 group ${className}`}
            role="img"
            aria-label={`${name} technology`}
        >
            <div
                className="flex items-center justify-center rounded-lg bg-slate-900/50 border border-slate-700/50 transition-all duration-300 group-hover:scale-110 group-hover:border-current"
                style={{
                    width: size,
                    height: size,
                    color: color,
                }}
            >
                <Icon
                    size={size * 0.6}
                    className="transition-transform duration-300 group-hover:rotate-12"
                />
            </div>
            {showLabel && (
                <span className="text-xs text-slate-400 group-hover:text-white transition-colors">
                    {name}
                </span>
            )}
        </div>
    );
};
