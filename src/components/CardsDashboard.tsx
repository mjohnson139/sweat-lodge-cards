import { useState, useEffect, Component } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
    Sparkles,
    Layers,
    Shuffle,
    BookOpen,
    Server,
    Loader2,
    AlertCircle,
    RefreshCw,
    ExternalLink,
    Compass
} from 'lucide-react';

/**
 * Card Data Interface
 */
interface Card {
    number: number;
    category: string;
    lakota_name: string;
    english_title: string;
    meaning: string;
}

/**
 * Error Boundary for graceful error handling
 */
interface ErrorBoundaryProps {
    children: ReactNode;
    fallback?: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback || (
                <div className="p-4 rounded-lg border border-error/30 bg-error/10">
                    <p className="text-sm text-error">Failed to render section</p>
                </div>
            );
        }
        return this.props.children;
    }
}

function StatusBar({
    toolCount,
    cardCount
}: {
    toolCount: number;
    cardCount: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-default bg-bg-secondary/80 backdrop-blur-sm px-4 py-3 mb-6"
        >
            <div className="flex items-center gap-4">
                <span className="font-mono font-bold text-sm text-accent">SWEAT://LODGE</span>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse-slow" />
                    <span className="font-mono text-xs text-text-secondary">READY</span>
                </div>
            </div>
            <div className="flex items-center gap-4 text-text-tertiary font-mono text-xs">
                <span>{toolCount} tools</span>
                <span>{cardCount} cards</span>
                <span>MCP Server</span>
            </div>
        </motion.div>
    );
}

export function CardsDashboard() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Static data for the dashboard since MCP server runs via stdio
    const toolCount = 6;
    const cardCount = 50;

    const tools = [
        {
            name: 'list_all_cards',
            description: 'Browse all 50 cards with optional category filter',
            icon: Layers,
            color: 'text-brand'
        },
        {
            name: 'get_card',
            description: 'Get detailed information about a specific card',
            icon: BookOpen,
            color: 'text-accent'
        },
        {
            name: 'draw_cards',
            description: 'Draw random cards with no duplicates',
            icon: Shuffle,
            color: 'text-success'
        },
        {
            name: 'list_spreads',
            description: 'List all available spreads',
            icon: Compass,
            color: 'text-warning'
        },
        {
            name: 'get_spread_info',
            description: 'Get spread details and usage guide',
            icon: BookOpen,
            color: 'text-info'
        },
        {
            name: 'perform_reading',
            description: 'Complete reading with short or in-depth interpretation',
            icon: Sparkles,
            color: 'text-brand'
        }
    ];

    const categories = [
        {
            name: 'Great Mysteries',
            range: '0-16',
            count: 17,
            description: 'Aspects of Wakan Tanka (the Great Spirit)'
        },
        {
            name: 'Supernaturals',
            range: '17-24',
            count: 8,
            description: 'Correspond to planetary energies'
        },
        {
            name: 'Elements of Sweat Lodge',
            range: '25-49',
            count: 25,
            description: 'Ceremonial elements and directional energies'
        }
    ];

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <Loader2 className="w-8 h-8 text-brand animate-spin" />
                    <p className="font-mono text-sm text-text-secondary">Loading cards...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <AlertCircle className="w-8 h-8 text-error" />
                    <p className="font-mono text-sm text-error">{error}</p>
                    <button
                        onClick={() => setError(null)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors font-mono text-sm"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 space-y-4">
            <StatusBar toolCount={toolCount} cardCount={cardCount} />

            {/* MCP Tools Grid */}
            <ErrorBoundary>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="rounded-xl border border-border-default bg-bg-secondary/80 backdrop-blur-sm p-5"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Server className="w-5 h-5 text-brand" />
                        <span className="font-mono text-sm font-semibold tracking-wider text-text-tertiary uppercase">MCP Tools</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {tools.map((tool, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-bg-tertiary/50 border border-border-subtle">
                                <tool.icon className={`w-5 h-5 ${tool.color} shrink-0 mt-0.5`} />
                                <div>
                                    <code className="font-mono text-sm text-text-primary">{tool.name}</code>
                                    <p className="text-xs text-text-tertiary mt-1">{tool.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </ErrorBoundary>

            {/* Card Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categories.map((category, i) => (
                    <ErrorBoundary key={i}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.05 }}
                            className="rounded-xl border border-border-default bg-bg-secondary/80 backdrop-blur-sm p-5"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-heading text-sm font-semibold text-text-primary">{category.name}</span>
                                <span className="font-mono text-xs text-brand">{category.count} cards</span>
                            </div>
                            <p className="text-xs text-text-tertiary mb-2">{category.description}</p>
                            <div className="text-xs text-text-secondary font-mono">Cards {category.range}</div>
                        </motion.div>
                    </ErrorBoundary>
                ))}
            </div>

            {/* Featured Spread */}
            <ErrorBoundary>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="rounded-xl border border-brand/30 bg-brand/5 backdrop-blur-sm p-5"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Compass className="w-5 h-5 text-brand" />
                        <span className="font-mono text-sm font-semibold tracking-wider text-brand uppercase">Four Directions Spread</span>
                    </div>
                    <p className="text-sm text-text-secondary mb-4">
                        Sacred circle providing balanced perspective on your question, drawing wisdom from the four cardinal directions.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { direction: 'West', theme: 'Meditation', color: 'bg-slate-700' },
                            { direction: 'North', theme: 'Renewal', color: 'bg-red-900' },
                            { direction: 'East', theme: 'Clarity', color: 'bg-yellow-700' },
                            { direction: 'South', theme: 'Growth', color: 'bg-slate-100' }
                        ].map((pos, i) => (
                            <div key={i} className="text-center p-3 rounded-lg bg-bg-secondary/80 border border-border-subtle">
                                <div className={`w-4 h-4 rounded-full ${pos.color} mx-auto mb-2`} />
                                <div className="font-mono text-xs text-brand">{pos.direction}</div>
                                <div className="text-xs text-text-tertiary">{pos.theme}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </ErrorBoundary>

            {/* API Access Footer */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex justify-center pt-4"
            >
                <div className="rounded-xl border border-border-subtle bg-bg-tertiary/50 backdrop-blur-sm p-6 max-w-md w-full text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <Server className="w-5 h-5 text-text-tertiary" />
                        <span className="font-mono text-sm font-semibold tracking-wider text-text-tertiary uppercase">MCP Server</span>
                    </div>
                    <code className="font-mono text-base text-brand block mb-3">bun run src/mcp/server.ts</code>
                    <p className="text-sm text-text-tertiary mb-4">Connect via stdio for AI assistant integration</p>
                    <a
                        href="/api/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-secondary hover:bg-bg-elevated text-text-secondary hover:text-text-primary border border-border-subtle transition-colors text-sm font-mono"
                    >
                        View API Docs <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </motion.div>

            {/* Cultural Note */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center py-4"
            >
                <p className="text-sm text-text-tertiary italic">
                    Created by Chief Archie Fire Lame Deer • We honor Lakota traditions
                </p>
                <p className="text-brand font-mono text-sm mt-1">Mitakuye Oyasin 🙏</p>
            </motion.div>
        </div>
    );
}
