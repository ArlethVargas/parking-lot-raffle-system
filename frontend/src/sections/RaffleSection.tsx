import { useState } from 'react';
import {
  Shuffle,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import Button from '../atoms/Button';
import Modal from '../molecules/Modal';

interface RaffleSectionProps {
  onRunRaffle: () => Promise<void>;
}

export default function RaffleSection({ onRunRaffle }: RaffleSectionProps) {
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunRaffle = async () => {
    setIsRunning(true);
    await onRunRaffle();
    setIsRunning(false);
    setIsConfirmModalOpen(false);
  };

  return (
    <div>
      <div className="flex items-center gap-5 mb-10">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/40">
          <Sparkles className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            Raffle Control
          </h2>
          <p className="text-lg text-gray-600 font-bold">
            Execute the quarterly parking spot raffle
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-10 shadow-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
              <Shuffle className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">
              How It Works
            </h3>
          </div>

          <div className="space-y-5">
            {[
              {
                step: 1,
                title: 'Eligibility Check',
                desc: 'Only residents registered for the raffle are eligible',
                color: 'from-purple-500 to-purple-600',
              },
              {
                step: 2,
                title: 'Random Assignment',
                desc: 'Available parking spots are randomly distributed',
                color: 'from-blue-500 to-blue-600',
              },
              {
                step: 3,
                title: 'Fresh Start',
                desc: 'Previous assignments are fully replaced',
                color: 'from-cyan-500 to-cyan-600',
              },
              {
                step: 4,
                title: 'Quarterly Cycle',
                desc: 'The raffle runs once every three months',
                color: 'from-pink-500 to-pink-600',
              },
            ].map(({
              step,
              title,
              desc,
              color,
            }) => (
              <div key={step} className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center text-white font-black shadow-lg`}
                >
                  {step}
                </div>
                <div>
                  <p className="text-base font-bold text-gray-900 mb-1">
                    {title}
                  </p>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 rounded-3xl p-10 shadow-2xl shadow-purple-500/40 text-white">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-black mb-1">
                  Important Warning
                </h3>
                <p className="text-purple-100 font-bold">
                  Please read carefully
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              {[
                '⚠️ Running the raffle will replace all current assignments',
                '🚫 This action cannot be undone',
                '✅ Only registered residents will be included',
              ].map((text) => (
                <div
                  key={text}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border-2 border-white/20"
                >
                  <p className="font-bold leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={() => setIsConfirmModalOpen(true)}
            >
              <Shuffle className="w-6 h-6 mr-3" strokeWidth={3} />
              <span className="text-xl">Run Raffle Now</span>
            </Button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        title="Confirm Raffle Execution"
      >
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <p className="font-bold text-amber-800 leading-relaxed">
                All current parking spot assignments will be permanently
                replaced. This action cannot be reversed.
              </p>
            </div>
          </div>

          <p className="text-gray-700 font-bold text-lg text-center">
            Are you absolutely sure you want to proceed?
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <Button
              variant="secondary"
              onClick={() => setIsConfirmModalOpen(false)}
              disabled={isRunning}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleRunRaffle}
              disabled={isRunning}
              aria-label="Confirm raffle"
            >
              {isRunning ? 'Running...' : 'Confirm'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
