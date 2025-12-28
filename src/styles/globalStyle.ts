import { StyleSheet } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Colors from '../constants/Colors';
import { moderateScale } from './metrics';
import { statusBarHeight } from '../constants/index';

export default StyleSheet.create({
  CustomFont: {
    fontSize: 17,
    color: 'black',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  smallCustomFont: {
    fontSize: moderateScale(12),
    color: '#334155',
    letterSpacing: 0.5,
  },
  fourteenCustomFont: {
    fontSize: responsiveFontSize(1.8),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  fourteen400: {
    fontSize: responsiveFontSize(1.8),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  thirteen: {
    fontSize: responsiveFontSize(1.7),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  thirteen600White: {
    fontSize: responsiveFontSize(1.9),
    color: Colors.white,
    letterSpacing: 0.5,
  },
  thirtyteen400Black: {
    fontSize: responsiveFontSize(1.7),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  fullAdvertiseBanner: {
    width: wp('100%'),
    marginTop: hp('1%'),
  },
  container: {
    flex: 1,
  },
  CommonTopBarContainer: {
    width: wp('100%'),
    backgroundColor: Colors.commonBgColor,
  },
  flexDirectionRow: {
    flexDirection: 'row',
  },
  androidSafeArea: {
    flex: 1,
  },
  btnText: {
    textAlign: 'center',
    fontSize: moderateScale(15),
    color: Colors.white,
    letterSpacing: 0.5,
  },
  tenCustomFont: {
    fontSize: moderateScale(10),
    color: '#6A7178',
    letterSpacing: 0.5,
  },
  numberCustomFont: {
    fontSize: moderateScale(15),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  dealTextCustomFontBold: {
    fontSize: moderateScale(10),
    color: '#00952E',
    marginTop: hp('2%'),
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  dealTextCustomFontMedium: {
    fontSize: moderateScale(10),
    color: '#00952E',
    marginTop: hp('2%'),
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  referText: {
    color: '#272B30',
    fontSize: responsiveFontSize(2.2),
    marginTop: hp('2%'),
    letterSpacing: 0.5,
  },
  exploreMoreText: {
    marginLeft: '5%',
    marginTop: hp('3%'),
    marginBottom: hp('1%'),
    fontSize: moderateScale(14),
    letterSpacing: 0.5,
    color: '#000000',
  },
  bottomSheetWrapper: {
    width: '90%',
    marginLeft: '5%',
    borderTopLeftRadius: 20,
    borderTopStartRadius: 20,
    borderTopRightRadius: 20,
  },
  editYourProfile: {
    fontSize: responsiveFontSize(1.7),
    letterSpacing: 0.5,
    color: '#6A7178',
    marginTop: hp('1%'),
  },
  sheetLabels: {
    fontSize: wp(3.4),
    color: '#6A7178',
    letterSpacing: 0.5,
    marginTop: wp(3.8),
    marginBottom: wp(0.4),
  },
  sheetTextInput: {
    borderColor: '#E2E8F0',
    borderWidth: 1,
    borderRadius: wp(2.25),
    paddingLeft: wp(3),
    marginTop: 4.5,
    color: Colors.darkGrayishBlue,
    fontSize: wp(4),
    letterSpacing: 0.5,
    height: 52,
  },
  yourWish_container: {
    borderColor: '#E2E8F0',
    borderWidth: 1,
    marginTop: hp('1%'),
    borderRadius: wp(2.5),
    height: 150,
  },
  yourWish: {
    paddingLeft: wp('5%'),
    color: Colors.darkGrayishBlue,
    letterSpacing: 0.5,
    textAlignVertical: 'top',
    fontSize: wp(3.8),
    maxHeight: '80%',
  },
  updateProfileBtn: {
    marginTop: hp('2%'),
    borderRadius: 10,
    height: hp('7%'),
    justifyContent: 'center',
    backgroundColor: '#466BFF',
    alignItems: 'center',
    width: wp('90%'),
    position: 'absolute',
    bottom: hp('5%'),
  },
  cancelProfileBtn: {
    marginTop: hp('2%'),
    borderRadius: 10,
    height: hp('7%'),
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderColor: '#ADB5BD',
    borderWidth: 1,
    width: wp('90%'),
  },
  sheetBtnText: {
    fontSize: moderateScale(14),
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  whiteBtnText: {
    fontSize: moderateScale(14),
    color: '#000000',
    letterSpacing: 0.5,
  },
  sixteen500Text: {
    fontSize: moderateScale(16),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  sixteen600Text: {
    fontSize: responsiveFontSize(2),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  sixteen700Text: {
    fontSize: responsiveFontSize(2.2),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  twelve500WhiteText: {
    fontSize: moderateScale(12),
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  twelve500BlackText: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.darkGrayishBlue,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  twelve400BlackText: {
    fontSize: responsiveFontSize(1.5),
    color: '#272B30',
    letterSpacing: 0.5,
  },
  twelve600BlackText: {
    fontSize: moderateScale(12),
    color: 'black',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  twelve600WhiteText: {
    fontSize: moderateScale(12),
    color: '#F8F9FA',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  eleven400BlackText: {
    fontSize: responsiveFontSize(1.5),
    color: Colors.lightGreyShade,
  },
  eleven500BlackText: {
    fontSize: responsiveFontSize(1.6),
    color: Colors.lightGreyShade,
  },
  ten400BlackText: {
    fontSize: responsiveFontSize(1.4),
    color: Colors.lightGreyShade,
    letterSpacing: 0.5,
  },
  ten500OrangeText: {
    fontSize: responsiveFontSize(1.5),
    color: '#FF851A',
    letterSpacing: 0.5,
  },
  nine600WhiteText: {
    fontSize: responsiveFontSize(1.4),
    color: Colors.white,
    letterSpacing: 0.5,
  },
  eight500GreenText: {
    fontSize: responsiveFontSize(1.4),
    color: '#00952E',
    letterSpacing: 0.5,
  },
  fifteen600Black: {
    fontSize: responsiveFontSize(1.9),
    color: Colors.darkGrayishBlue,
  },
  twenty500Grey: {
    fontSize: responsiveFontSize(3),
    color: Colors.placeHolderColor,
  },
  screenContainer: {
    flex: 1,
    paddingTop: statusBarHeight,
    backgroundColor: Colors.commonBgColor,
  },
  screenContainerInner: {
    flex: 1,
    paddingBottom: wp(2),
    paddingHorizontal: wp(2),
    backgroundColor: Colors.commonBgColor,
  },
  screenContainerInnerHome: {
    flex: 1,
    paddingBottom: wp(2),
    // paddingHorizontal: wp(2),
    backgroundColor: Colors.commonBgColor,
  },
  flexBox: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gradient: {
    borderRadius: 4,
    width: wp('50%'),
    height: 1,
    alignSelf: 'center',
    marginLeft: wp('2%'),
  },
  content: {
    flex: 1,
    padding: 1,
  },
  padding_05_percentage: {
    padding: wp('0.5%'),
  },
  padding_1_percentage: {
    padding: wp('1%'),
  },
  padding_2_percentage: {
    padding: wp('2%'),
  },
  padding_3_percentage: {
    padding: wp('3%'),
  },
  padding_4_percentage: {
    padding: wp('4%'),
  },
  padding_5_percentage: {
    padding: wp('5%'),
  },
});
