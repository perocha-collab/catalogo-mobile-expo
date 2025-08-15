import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, StatusBar } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../slices/authSlice';
import { colors, spacing, radius } from '../theme';

// mock de credenciais p/ demonstração (mude se quiser)
const VALID_USER = 'rogger_pereira21@hotmail.com';
const VALID_PASS = '123456';

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);
  const [invalidCreds, setInvalidCreds] = useState(false);

  const userEmpty = !username.trim();
  const passEmpty = !password.trim();
  const emailError = touched && userEmpty;
  const passError  = touched && passEmpty;
  const invalidForm = userEmpty || passEmpty;

  function handleLogin() {
  const uEmpty = !username.trim();
  const pEmpty = !password.trim();

  setTouched(true);
  setInvalidCreds(false);

  if (uEmpty || pEmpty) return;

  if (username !== VALID_USER || password !== VALID_PASS) {
    setInvalidCreds(true);
    return;
  }

  // Apenas loga – quem muda a pilha é o RootNavigator
  dispatch(login({ email: username }));
  // NÃO chame navigation.replace('HomeTabs')
}


  return (
    <View style={styles.container}>
      {/* Topo azul centralizado */}
      <View style={styles.blueTop}>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
        <Text style={styles.titleWhite}>Bem-vindo de volta!</Text>
        <Text style={styles.subtitleWhite}>
          Insira seus dados para entrar na sua conta.
        </Text>
      </View>

      {/* Card de login */}
      <View style={styles.card}>
        {invalidCreds && (
          <View style={styles.globalErrorBox}>
            <Text style={styles.globalErrorText}>Username ou senha inválidos</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            placeholder="Username"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            value={username}
            onChangeText={(v) => { setUsername(v); if (invalidCreds) setInvalidCreds(false); }}
            style={[styles.input, emailError && styles.inputError]}
            returnKeyType="next"
          />
          {emailError && <Text style={styles.helperError}>• Campo obrigatório</Text>}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            placeholder="Senha"
            placeholderTextColor={colors.muted}
            secureTextEntry
            value={password}
            onChangeText={(v) => { setPassword(v); if (invalidCreds) setInvalidCreds(false); }}
            style={[styles.input, passError && styles.inputError]}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
          {passError && <Text style={styles.helperError}>• Campo obrigatório</Text>}
        </View>

        <Pressable
          onPress={handleLogin}
          disabled={invalidForm}
          style={[styles.button, invalidForm && { opacity: 0.6 }]}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  blueTop: {
    height: '50%',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWhite: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitleWhite: {
    color: '#E6F0FF',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: spacing.xl, // afasta do card
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.xl,
    width: '90%',
    alignSelf: 'center',
    marginTop: -24, // sobre o azul
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  globalErrorBox: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  globalErrorText: { color: colors.danger, fontWeight: '700', textAlign: 'center' },

  field: { marginBottom: spacing.sm },
  label: { fontSize: 13, color: colors.text, marginBottom: 6, fontWeight: '600' },

  input: {
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputError: { borderColor: colors.danger },
  helperError: { marginTop: 6, color: colors.danger, fontSize: 13 },

  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
