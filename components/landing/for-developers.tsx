'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui'
import Link from 'next/link'

const codeExample = `import { BurnTheSquare } from '@burnthesquare/sdk';

const audio = new BurnTheSquare({
  apiKey: 'bts_your_api_key_here',
  project: 'your-project-id'
});

// Load your configured tracks
await audio.load();

// Start the music
audio.play();

// React to gameplay - that's it!
audio.setState('combat');   // Drums intensify
audio.setState('stealth');  // Tension builds
audio.setState('victory');  // Full release`

export function ForDevelopers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const features = [
    { icon: '⚡', title: 'One SDK', description: 'Drop-in integration for Unity, Unreal, and web' },
    { icon: '🎵', title: 'Millions of tracks', description: 'Licensed catalog ready to use' },
    { icon: '🤖', title: 'AI generation', description: 'Procedural fill for seamless transitions' },
    { icon: '📊', title: 'Analytics', description: 'Real-time engagement metrics' },
  ]

  return (
    <section ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-fire text-black px-3 py-1 text-sm font-bold uppercase tracking-wide mb-6">
              For Developers
            </div>

            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">
              One SDK.
              <br />
              Zero friction.
            </h2>

            <p className="text-ash text-lg mb-8">
              Integrate adaptive audio in minutes. Configure states in our dashboard.
              Music that responds to your game, not the other way around.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <h4 className="font-bold text-white">{feature.title}</h4>
                    <p className="text-sm text-ash">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/signup">
              <Button size="lg">
                GET YOUR API KEY
              </Button>
            </Link>
          </motion.div>

          {/* Code Snippet */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-black border border-smoke overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-smoke">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-ember" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-pulse" />
                </div>
                <button
                  onClick={copyCode}
                  className="text-xs text-ash hover:text-fire transition-colors uppercase tracking-wide"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Code */}
              <pre className="p-4 overflow-x-auto text-sm">
                <code className="font-mono text-ash">
                  {codeExample.split('\n').map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      {line.includes('import') && (
                        <span>
                          <span className="text-ember">import</span>
                          {' { '}
                          <span className="text-warning">BurnTheSquare</span>
                          {' } '}
                          <span className="text-ember">from</span>
                          {' '}
                          <span className="text-pulse">'@burnthesquare/sdk'</span>
                          {';'}
                        </span>
                      )}
                      {line.includes('const audio') && (
                        <span>
                          <span className="text-ember">const</span>
                          {' '}
                          <span className="text-white">audio</span>
                          {' = '}
                          <span className="text-ember">new</span>
                          {' '}
                          <span className="text-warning">BurnTheSquare</span>
                          {'({'}
                        </span>
                      )}
                      {line.includes('apiKey:') && (
                        <span className="pl-4">
                          <span className="text-white">apiKey</span>
                          {': '}
                          <span className="text-pulse">'bts_your_api_key_here'</span>
                          {','}
                        </span>
                      )}
                      {line.includes('project:') && (
                        <span className="pl-4">
                          <span className="text-white">project</span>
                          {': '}
                          <span className="text-pulse">'your-project-id'</span>
                        </span>
                      )}
                      {line === '});' && <span>{'});'}</span>}
                      {line.includes('// Load') && (
                        <span className="text-ash">{line}</span>
                      )}
                      {line.includes('await audio.load') && (
                        <span>
                          <span className="text-ember">await</span>
                          {' '}
                          <span className="text-white">audio</span>
                          {'.'}<span className="text-warning">load</span>{'();'}
                        </span>
                      )}
                      {line.includes('// Start') && (
                        <span className="text-ash">{line}</span>
                      )}
                      {line.includes('audio.play()') && (
                        <span>
                          <span className="text-white">audio</span>
                          {'.'}<span className="text-warning">play</span>{'();'}
                        </span>
                      )}
                      {line.includes('// React') && (
                        <span className="text-ash">{line}</span>
                      )}
                      {line.includes("setState('combat')") && (
                        <span>
                          <span className="text-white">audio</span>
                          {'.'}<span className="text-warning">setState</span>{'('}
                          <span className="text-pulse">'combat'</span>{')'};
                          <span className="text-ash">   // Drums intensify</span>
                        </span>
                      )}
                      {line.includes("setState('stealth')") && (
                        <span>
                          <span className="text-white">audio</span>
                          {'.'}<span className="text-warning">setState</span>{'('}
                          <span className="text-pulse">'stealth'</span>{')'};
                          <span className="text-ash">  // Tension builds</span>
                        </span>
                      )}
                      {line.includes("setState('victory')") && (
                        <span>
                          <span className="text-white">audio</span>
                          {'.'}<span className="text-warning">setState</span>{'('}
                          <span className="text-pulse">'victory'</span>{')'};
                          <span className="text-ash">  // Full release</span>
                        </span>
                      )}
                      {line === '' && <br />}
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-fire/20 to-ember/20 blur-xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
