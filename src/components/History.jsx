import { Plus } from 'iconoir-react'

function fmt(iso) {
  try {
    return new Date(iso).toLocaleString('uk-UA', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
    })
  } catch { return iso }
}

export default function History({ snapshots, onRestore, onSnapshotNow, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal history-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Історія версій</h2>
        <p className="history-hint">Автоматичні знімки ваших даних — можна відкотитись на будь-який.</p>

        <button className="btn ghost small history-now" onClick={onSnapshotNow}>
          <Plus width={15} height={15} /> Зберегти знімок зараз
        </button>

        {snapshots.length === 0 ? (
          <p className="day-empty">Ще немає знімків. З'являться під час роботи.</p>
        ) : (
          <div className="history-list">
            {snapshots.map((s) => {
              const d = s.data || {}
              return (
                <div className="history-row" key={s.id}>
                  <div className="history-meta">
                    <span className="history-date">{fmt(s.created_at)}</span>
                    <span className="history-counts">
                      {(d.projects || []).length} проєктів · {(d.tasks || []).length} завдань · {(d.todos || []).length} тасок
                    </span>
                  </div>
                  <button className="btn ghost small" onClick={() => onRestore(s)}>Відновити</button>
                </div>
              )
            })}
          </div>
        )}

        <div className="modal-actions">
          <button className="btn primary" onClick={onClose}>Закрити</button>
        </div>
      </div>
    </div>
  )
}
