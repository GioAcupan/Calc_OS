import { lazy, Suspense, useState } from 'react'
import {
  Cloud,
  CloudCheck,
  CloudOff,
  CloudAlert,
  CloudUpload,
  RefreshCw,
  QrCode,
  Unlink,
  Check,
  Copy,
} from 'lucide-react'
import { go, useStudy } from '../state'
import { Modal } from '../ui'
import { formatCode } from './cipher'
import { useCloud, syncNow, connect, invite, cancelInvite, pairingCode, disconnect } from './client'
import './sync.css'

const QR = lazy(() => import('qrcode.react').then((m) => ({ default: m.QRCodeSVG })))
const icons = {
  off: Cloud,
  waiting: CloudUpload,
  working: RefreshCw,
  current: CloudCheck,
  offline: CloudOff,
  error: CloudAlert,
  conflict: CloudAlert,
}
const labels = {
  off: 'Cloud sync',
  waiting: 'Saved here · upload pending',
  working: 'Syncing…',
  current: 'Synced',
  offline: 'Offline · saved here',
  error: 'Sync paused',
  conflict: 'Choose which edits to keep',
}

export function SyncButton() {
  const { phase, linked } = useCloud()
  if (!linked) return null
  const Icon = icons[phase]
  const review = ['conflict', 'error', 'offline'].includes(phase)
  const title = labels[phase] + (review ? ' · Open sync settings' : ' · Sync now')
  return (
    <button
      className={'icon sync-button ' + phase}
      aria-label={title}
      title={title}
      disabled={phase === 'working'}
      onClick={() => (review ? go('settings') : void syncNow())}
    >
      <Icon size={18} />
    </button>
  )
}
function Conflict() {
  const { problem } = useCloud()
  return (
    <div className="sync-conflict">
      {!navigator.onLine && <p role="status">Reconnect before choosing edits.</p>}
      <p>
        Both devices changed the same data. Choose which version to keep for <strong>{problem}</strong>. Other
        progress will be combined.
      </p>
      <div className="actions">
        <button className="btn compact" onClick={() => syncNow('device')}>
          Keep this device’s edits
        </button>
        <button className="btn compact" onClick={() => syncNow('cloud')}>
          Keep cloud edits
        </button>
      </div>
    </div>
  )
}
export function ConnectPrompt() {
  const { phase, problem, invite } = useCloud()
  const s = useStudy()
  if (!invite) return null
  const busy = phase === 'working'
  return (
    <Modal
      title="Connect this browser?"
      close={() => {
        if (!busy) cancelInvite()
      }}
    >
      {phase === 'conflict' ? (
        <Conflict />
      ) : (
        <>
          <p>
            Sync this browser with the private CalcOS profile. Your study plan, answers, notes, grades and
            current practice will be encrypted and combined with the cloud copy.
          </p>
          {!!(s.opened.length + s.attempts.length) && (
            <p className="solo">
              This browser has {s.read.length} lessons marked read and {s.attempts.length} attempts.
            </p>
          )}
          <p className="solo">Only connect a device you trust using your own code.</p>
          {problem && (
            <p role="alert" className="fail solo">
              {problem}
            </p>
          )}
          <div className="actions">
            <button className="btn primary" disabled={busy} onClick={() => connect()}>
              <Cloud />
              {busy ? 'Syncing…' : phase === 'error' ? 'Retry connection' : 'Connect and sync'}
            </button>
            <button className="text" disabled={busy} onClick={cancelInvite}>
              Cancel
            </button>
          </div>
        </>
      )}
    </Modal>
  )
}
function PairPhone({ close }: { close: () => void }) {
  const [copied, mark] = useState(false)
  const code = pairingCode()
  return (
    <Modal title="Pair phone" close={close}>
      <p>
        Scan with your phone camera, open the link, then choose <b>Connect and sync</b>.
      </p>
      <div className="pair-qr">
        <Suspense fallback={<small>Making code…</small>}>
          <QR
            title="Private CalcOS pairing code"
            size={198}
            marginSize={4}
            level="M"
            value={location.origin + '/#/connect/' + code}
          />
        </Suspense>
      </div>
      <p>Or enter this code in Settings → Cloud sync.</p>
      <div className="pair-code">
        <code>{formatCode(code)}</code>
        <button
          className="icon"
          aria-label="Copy sync code"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(formatCode(code))
              mark(true)
            } catch {
              mark(false)
            }
          }}
        >
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
      <small>Keep this private. Anyone with the code can read and change your progress.</small>
    </Modal>
  )
}
export default function CloudPanel() {
  const { linked, phase, problem, checked } = useCloud()
  const [code, write] = useState(''),
    [pair, show] = useState(false),
    [entry, open] = useState(false)
  const Icon = icons[phase]
  const busy = phase === 'working'
  return (
    <section className="card sync-panel">
      <h2>
        <Icon size={22} /> Cloud sync
      </h2>
      {linked ? (
        <>
          <div className="sync-state" role="status">
            <strong>{labels[phase]}</strong>
            {checked > 0 && (
              <small>
                Last checked{' '}
                {new Date(checked).toLocaleString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </small>
            )}
          </div>
          {phase === 'conflict' ? (
            <Conflict />
          ) : (
            <>
              <p>
                {problem ||
                  (phase === 'offline'
                    ? 'Study offline. Changes upload when you reconnect.'
                    : 'Progress syncs automatically. Before switching devices, tap the cloud above and wait for the checkmark.')}
              </p>
              <div className="actions">
                <button className="btn primary compact" disabled={busy} onClick={() => syncNow()}>
                  <RefreshCw />
                  Sync now
                </button>
                <button className="btn compact" onClick={() => show(true)}>
                  <QrCode />
                  Pair phone
                </button>
              </div>
            </>
          )}
          <button
            className="text subtle solo"
            disabled={busy}
            onClick={() => {
              if (
                confirm(
                  'Stop syncing this browser? The local and cloud copies will remain. Keep the private code so you can reconnect.',
                )
              )
                disconnect()
            }}
          >
            <Unlink />
            Disconnect this device
          </button>
          {pair && <PairPhone close={() => show(false)} />}
        </>
      ) : (
        <>
          <p>
            This browser saves your progress locally. You can link it to the site owner’s private profile with
            a sync code.
          </p>
          {!entry ? (
            <button className="btn compact solo" onClick={() => open(true)}>
              Enter sync code
            </button>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const value = code.trim()
                if (value) {
                  write('')
                  open(false)
                  invite(value)
                }
              }}
            >
              <label>
                Private sync code
                <input
                  type="password"
                  value={code}
                  onChange={(e) => write(e.target.value)}
                  maxLength={64}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
              <div className="actions">
                <button className="btn primary compact" disabled={!code.trim() || busy}>
                  Connect device
                </button>
                <button
                  className="text"
                  type="button"
                  onClick={() => {
                    write('')
                    open(false)
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </section>
  )
}
