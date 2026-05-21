import { StyleSheet } from 'react-native';

import colors from './colors';

const globalStyles = StyleSheet.create({

  // ======================
  // CONTAINER
  // ======================

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 20,
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  between: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // ======================
  // TEXT
  // ======================

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.text,
  },

  subtitle: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 5,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },

  text: {
    fontSize: 16,
    color: colors.text,
  },

  smallText: {
    fontSize: 14,
    color: colors.gray,
  },

  whiteText: {
    color: '#fff',
  },

  bold: {
    fontWeight: 'bold',
  },

  // ======================
  // INPUT
  // ======================

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: colors.text,
  },

  textarea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: colors.text,
    height: 120,
    textAlignVertical: 'top',
  },

  // ======================
  // BUTTON
  // ======================

  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonSecondary: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonDanger: {
    backgroundColor: colors.danger,
    padding: 15,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonSuccess: {
    backgroundColor: colors.success,
    padding: 15,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // ======================
  // CARD
  // ======================

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.1,
    shadowRadius: 5,

    elevation: 3,
  },

  cardImage: {
    width: '100%',
    height: 180,
    borderRadius: 15,
  },

  // ======================
  // MARGIN
  // ======================

  mt5: {
    marginTop: 5,
  },

  mt10: {
    marginTop: 10,
  },

  mt15: {
    marginTop: 15,
  },

  mt20: {
    marginTop: 20,
  },

  mt30: {
    marginTop: 30,
  },

  mb5: {
    marginBottom: 5,
  },

  mb10: {
    marginBottom: 10,
  },

  mb15: {
    marginBottom: 15,
  },

  mb20: {
    marginBottom: 20,
  },

  mb30: {
    marginBottom: 30,
  },

  // ======================
  // PADDING
  // ======================

  p10: {
    padding: 10,
  },

  p15: {
    padding: 15,
  },

  p20: {
    padding: 20,
  },

  // ======================
  // IMAGE
  // ======================

  image: {
    width: '100%',
    height: 200,
    borderRadius: 15,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

});

export default globalStyles;