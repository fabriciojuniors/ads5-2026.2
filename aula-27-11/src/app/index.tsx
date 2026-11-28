import { useCarros } from '@/hooks/useCarros';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export interface Carro {
  id: number;
  modelo: string;
  marca: string;
  ano: number;
  preco: number;
  imagem_url: string;
}

export default function CarrosScreen() {
  const [carros, setCarros] = useState<Carro[]>([]);
  const { criar, carregar, excluir } = useCarros()

  // Estados do formulário
  const [modelo, setModelo] = useState('');
  const [marca, setMarca] = useState('');
  const [ano, setAno] = useState('');
  const [valorMedio, setValorMedio] = useState('');
  const [urlImagem, setUrlImagem] = useState('');

  async function carregarCarros() {
    const carrosSalvos =  await carregar();
    setCarros(carrosSalvos);
  }

  async function handleCadastrar() {
    if (!modelo.trim() || !marca.trim() || !ano.trim() || !valorMedio.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios.');
      return;
    }

    const novoCarro = {
      modelo: modelo.trim(),
      marca: marca.trim(),
      ano: Number(ano),
      preco: Number(valorMedio.replace(',', '.')),
      imagem_url: urlImagem.trim(),
    };

    // TODO (SQLite): Substituir pelo INSERT INTO carros (...) e recarregar com SELECT
    await criar(novoCarro)
    await carregarCarros()

    // Limpa os campos
    setModelo('');
    setMarca('');
    setAno('');
    setValorMedio('');
    setUrlImagem('');
  }

  async function handleExcluir(id: number) {
    // TODO (SQLite): Substituir pelo DELETE FROM carros WHERE id = ?
    await excluir(id);
    await carregarCarros()
  }

  function formatarMoeda(valor: number) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }
  
  useEffect(() => {
    carregarCarros()
  }, [])

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.titulo}>Cadastro de Carros</Text>

      {/* Formulário */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Modelo (ex: HB20)"
          value={modelo}
          onChangeText={setModelo}
        />

        <TextInput
          style={styles.input}
          placeholder="Marca (ex: Hyundai)"
          value={marca}
          onChangeText={setMarca}
        />

        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Ano (ex: 2022)"
            keyboardType="numeric"
            maxLength={4}
            value={ano}
            onChangeText={setAno}
          />

          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Valor médio (ex: 65000)"
            keyboardType="decimal-pad"
            value={valorMedio}
            onChangeText={setValorMedio}
          />
        </View>

        <TextInput
          style={styles.input}
          placeholder="URL da imagem (https://...)"
          autoCapitalize="none"
          keyboardType="url"
          value={urlImagem}
          onChangeText={setUrlImagem}
        />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleCadastrar}>
          <Text style={styles.textoBotaoSalvar}>Cadastrar Carro</Text>
        </TouchableOpacity>
      </View>

      {/* Listagem */}
      <Text style={styles.subtitulo}>Modelos Cadastrados ({carros.length})</Text>

      <FlatList
        data={carros}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum carro cadastrado ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imagem_url ? (
              <Image
                source={{ uri: item.imagem_url }}
                style={styles.imagem}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.imagem, styles.imagemPlaceholder]}>
                <Text style={styles.textoPlaceholder}>Sem foto</Text>
              </View>
            )}

            <View style={styles.info}>
              <Text style={styles.modelo}>{item.modelo}</Text>
              <Text style={styles.detalhes}>
                {item.marca} • {item.ano}
              </Text>
              <Text style={styles.valor}>{formatarMoeda(item.preco)}</Text>
            </View>

            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => handleExcluir(item.id)}
            >
              <Text style={styles.textoExcluir}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
    paddingTop: 48,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginTop: 16,
    marginBottom: 8,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    gap: 8,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#F8FAFC',
  },
  halfInput: {
    flex: 1,
  },
  botaoSalvar: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  textoBotaoSalvar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  lista: {
    gap: 10,
    paddingBottom: 24,
  },
  listaVazia: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    gap: 12,
    elevation: 2,
  },
  imagem: {
    width: 72,
    height: 72,
    borderRadius: 8,
  },
  imagemPlaceholder: {
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoPlaceholder: {
    fontSize: 11,
    color: '#64748B',
  },
  info: {
    flex: 1,
  },
  modelo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  detalhes: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  valor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16A34A',
    marginTop: 4,
  },
  botaoExcluir: {
    backgroundColor: '#FEE2E2',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoExcluir: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
});