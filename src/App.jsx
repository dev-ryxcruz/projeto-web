import React, { use, useState } from 'react';
import initialUsers from './users.json';

export default function App() {
  const [users, setUsers] = useState(initialUsers);

  const [usuarioLogado] = useState({
    nome: 'Admin Teste',
    nivelAcesso: 1
  });

  const getCorLinha = (nivel) => {
    switch (nivel) {
      case 1:
        return '#ff0000'; // Vermelho Admin
      case 2:
        return '#0966fb'; // Azul Editor
      case 3:
        return '#00ff22'; // Verde Visualizador
      default:
        return 'transparent';
    }
  }

  const [busca, setBusca] = useState('');

  const alterarNivel = (id, novoNivel) => {
    if (usuarioLogado.nivelAcesso !== 1) {
      alert('Acesso negado: Apenas nível 1 pode alterar o nível de acesso.');
      return;
    }

    const novosUsuarios = users.map(user => {
      if (user.id === id) {
        alert(`Nível de acesso do usuário ${user.nome} alterado para ${novoNivel}`);
        return { ...user, nivelAcesso: parseInt(novoNivel) };
      }
      return user;
    });
    setUsers(novosUsuarios);
  };

  const usuariosFiltrados = users.filter(user =>
    user.nome.toLowerCase().includes(busca.toLowerCase()) ||
    user.email.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Sistema de Controle de Acesso</h1>

      <input
        type='text'
        placeholder='Filtrar nome ou email'
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px', borderRadius: '4px', border: '1px solid #ccc' }}
      />

      <p>Logado como: <strong>{usuarioLogado.nome}</strong> (Nível: {usuarioLogado.nivelAcesso})</p>

      <hr />

      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', marginTop: '20px', borderCollapse: 'collapse', color: 'white' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Nível Atual</th>
            <th>Ações (Admin Only)</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFiltrados.map(user => (
            <tr key={user.id} style={{ backgroundColor: getCorLinha(user.nivelAcesso) }}>
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.cargo}</td>
              <td>
                <span style={{
                  padding: '5px',
                  borderRadius: '4px',
                  background: user.nivelAcesso === 1 ? '#ff0000' : user.nivelAcesso === 2 ? '#0966fb' : '#00ff22',
                  color: '#fff',
                  fontWeight: 'bold'
                }}>
                  Nível {user.nivelAcesso}
                </span>
              </td>
              <td>
                <select
                  value={user.nivelAcesso}
                  disabled={usuarioLogado.nivelAcesso !== 1}
                  onChange={(e) => alterarNivel(user.id, e.target.value)}
                >
                  <option value="1">1 - Admin</option>
                  <option value="2">2 - Editor</option>
                  <option value="3">3 - Visualizador</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}