export default function ClientCard({ client, onRemove, onToggle }) {
  return (
    <article className="client-row">
      <div>
        <strong>{client.name}</strong>
        <p className="muted" style={{ margin: '5px 0' }}>
          {client.email}
        </p>
        <span className="pill">{client.active ? 'А̭кт̉̾ͯи̥̞ͣ̒в̨̄͛е̶н̧̪̯̹͊' : 'Н̸͙е͑ͩа̶͚̗к̴т̖̣ͤͅи̶̦̞͑̂̌в͂е̶̞н̵͈̯ͬ͊͐'}</span>
      </div>
      <div className="client-actions">
        <button
          type="button"
          className="secondary"
          onClick={() => onToggle(client.id)}
        >
          И̘ͩзмͨ͆е̨͓̪͆̈̃ͅн̭̄ͨи̨̭̫т̩̭̄ь̴ͩ͆ с̸͑̌т̶̩̥ͣ̃ͬа͔͆ͪт̵̈͛ў̶̘̔с̨̞̲
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => onRemove(client.id)}
        >
          У͐̓д̂̔а͒̅̀л̴̳ит̸̙̳̂ͥ̿ь̶̠͚̮͑͂
        </button>
      </div>
    </article>
  );
}
