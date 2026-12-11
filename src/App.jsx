import { useState } from 'react';
import ClientCard from './components/ClientCard.jsx';
const initialClients = [
  {
    id: 1,
    name: 'А̃н͍н̵̠̙а̠ͫ̾ͨ Пе̝̫̝ͮ̔ͯт̴͍̺͕͂͆р̬͌̌о̮̖в̷а̭̳̹̓ͭ͒',
    email: 'a̭ͬ̀̋n̴͇͕͕ň̷͙̮̠a̝̩ͭͩ@e̲̻͎ͨx̃ͣ̆ǻ͙m̶ͩ̌p̘̟͙l̶͎͈̹̃e̜̝̖ͮ͂͐.̖̩̙͑̍͆c̥̥o̸̰̪̓̏m̞̄͒͋',
    active: true,
  },
  {
    id: 2,
    name: 'И̧̘в̷͎̪̲̃а̨̗ͯͅн̧̽͊ С̨͎и̶̯̟̭̑́д̠̐̉ͥо͔р̵о̶͇͊ͫ̀в̴̟͕̹͋́̇',
    email: 'i͕̖am̵̼̖̲͂̋v̴̙̩̟a͍̥̗ͫ̒̍n̖̥̫@̂͐̀ex̶̳̖̟̔̅ͣp̨̼̤̼̐̾l̶͂̑͂e͉̩̲̎ͭͣ.c̵̾̽o̼m̵ͤ͂',
    active: false,
  },
  {
    id: 3,
    name: 'М̸̖͚̄̈а̱̮̋ͅр̶̳и̴я̴̯͚̇͋ С̖̥̉ͧͅм̴̃ͥͭи̻ͣр̵͓̯̄н̻̖͖ͥо̓ͧв̦̰͋а̴͔ͧ͂ͬ',
    email: 'm̨̜̱ͬͥͦa̶̾͛r̙i̸̇̔́a̴͕͚̲@̵͚ͭe̅x̵͕̣̖ͩͮả͓͊mp̵̮̪l̨͔͖͒ͤe.̲̭c̶̍̈o̶̫͓͌m͒͋͂',
    active: true,
  },
];
export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [query, setQuery] = useState('');
  const handleAdd = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;
    const newClient = {
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      active: true,
    };
    setClients((prev) => [newClient, ...prev]);
    setName('');
    setEmail('');
  };
  const handleRemove = (id) => {
    setClients((prev) => prev.filter((client) => client.id !== id));
  };
 const toggleStatus = (id) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id ? { ...client, active: !client.active } : client
      )
    );
  };
  const visibleClients = clients.filter((client) =>
    client.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>C̸ͧ̓̐l̳̼͒̏̏i̙͖̤͋ͥ͑ḛ͙̦̑ͨn̫̮ͬͤͅţ͇̩̙̎ͦ M̗̍ăn̨̠a̵͚̦̒g̗̫͎͌͋͆eͫͣrͭ</h1>
      <p className="lead">
        Д̵̹̹ͮͫо̵͙̟̯ͣб̃а̩̟ͤв͚̩̠л̣̂ͬя̴͈̂й̶̳̫͂ͧт̸̺͂е̞̱͋̔ к̸͕̇л̶̉̍й̫̲͕̑ͨе̰̠̗̄н̵̜͔ͬт̵͎͉ͣ̃о̞͕͛ͮͪв̶͈͛̐ͥ,̶̺̱ͣ͋ͯ ӥ̶̞щ̜и̯͔̙т̧̳е͕̝̮̔̍ п̙̳͉̌͂̌о̶̳͉ и̹͖̾ͯм͙̩̱͌е̶͈̍н̘͊͆ͫи̨͙̭̒ и̝̼͚ у͎̝̏п͑ͧ̽рͩа̟͙͊в̴͍ͅл͈я̨͓̜̬͛͋й̯͇́͂ͨт̪̌е̸̯̦̫͑ͬ̔ с͔т̴а̸̘͈т̣у̴ͬс̷͍̊̿ͩом͎̙̰͂͗͆.̸̝̲̪́
      </p>
      <section className="panel">
        <h2>Н̶ͬ̍о͗в͚͕ͫ͗ы̴̼̅ͯй̧̼̯̝ͨ̍ к͎̪л̧̱̉ͪ̽и̴̙̖̖͐е̶̞̏̃н̹̑т̷̰̑ͮ</h2>
        <form className="form-grid" onSubmit={handleAdd}>
          <div className="field">
            <label htmlFor="clientName">И̶̩̮м̸̙̞̀ͫя͕̞͔̔</label>
            <input
              id="clientName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Фа̶͙̺͙͒м̆͐̾и̴̖͉̮ͩ̋ͪл̸̗̯͛͐̌и̭̮̂ͬя̮̱̣̽͐ И̴м̶я̷̦̆ͣ̄"
            />
          </div>
          <div className="field">
            <label htmlFor="clientEmail">Ȇ͍͍̣ͧmͯ̿͊aͪȉ̴̼̊ͤl̫͛̐</label>
            <input
              id="clientEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="c͉̔̄ͪl̟͗i͔̾͑̋e̴̪̺̙̅͋n̴̺̞̤ṭ̷͍̿̉͂@̴̜̯̗è̸͍͐x̝͈͕͊a̴͈̬ͤ̃̔m̸̟̺̙ͬ́ͨp̧͓l̵̮͐ȩ̯̭̺.̌ͅc̶̙̩͓ͭ̂o̸͖̜̐͗m̧͚"
            />
          </div>
          <button type="submit">Д̴̮̊ͩͤͅо̴б̮͙а̴̾в̸и͆̐т͇̤̾ь̶̱̩ͮ</button>
        </form>
        <div className="toolbar" style={{ marginTop: 26 }}>
          <div className="field" style={{ flex: 1, minWidth: 220 }}>
            <label htmlFor="search">П̯̥̪о̧̰̺͊̔ис̦̹к͖̇̄̊ пͬо̵ и̷̗ͫ̾м̰̫̱̿ͩе̬̖̝͑̽н̷̗͔͙͌и̵</label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Нͅа̵̗̜̫ч̟ͪн̎и̨̺т̪̄͂̃е̰͌́ в̧̂͂во͎̉дͧͧ̽и̥͖͂т̦ь̵ и̰̭͍͗ͮмя̶͕͂"
            />
          </div>
          <span className="pill">В̵̟с̴͌ег̵̗̟̮ͫо̨͋ к̷͖͔̯̔͑л̩и̸̠͙̣̍̀͊е̜̼́̽н̸̲̟ͬͥт̶̙̲̊о͍̱в͐͗:̦̝́͗͒ {clients.length}</span>
        </div>
        <div aria-live="polite">
          {visibleClients.length === 0 ? (
            <p className="muted">Н̩͉̳йч̷͓̭̞ͣе̵г̿ͤͮо̟ͩ̽ͦ н̬͇͍ͤ̅̔е̏̒̆ н̶̩а͙ͪй̸̃ͅд̸е͈͚ͪ͒н̸̝̺̳о̵͉͊̑ͅ</p>
          ) : (
            visibleClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onRemove={handleRemove}
                onToggle={toggleStatus}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}
