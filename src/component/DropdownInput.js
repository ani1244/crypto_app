import { Icon, useTheme } from '@rneui/themed';
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { fontFamily } from '../theme/typography';
import { SvgUri } from 'react-native-svg';

const { height, width } = Dimensions.get('window');



export default function DropdownInput({
  value = '',
  onChange = () => { },
  style = {},
  ontions = [],
  placeholder,
}) {
  const [isOpen, setIsOpen] = useState(false);
  // const {
  //   theme: {colors},
  // } = useTheme();

  const getDefaultValue = () => {
    let defaultValue = '';
    if (value) {
      let filterValue = ontions.filter(item => item.value == value);
      if (filterValue.length > 0) {
        defaultValue = filterValue[0]?.name ?? filterValue[0]?.label;
      }
    }
    return defaultValue;
  };

  const getDefaultImage = () => {
    let defaultImage = '';
    if (value) {
      let filterValue = ontions.filter(item => item.value == value);
      if (filterValue.length > 0) {
        defaultImage = filterValue[0]?.image ?? filterValue[0]?.label;
      }
    }
    return defaultImage;
  };

  return (
    <View style={[styles.dropdownInput, style]}>
      <TouchableOpacity
        style={styles.defaultStyle}
        onPress={() => setIsOpen(true)}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <SvgUri
            width="25"
            height="25"
            uri={getDefaultImage()}
          />
          <Text style={styles.dropdownTxt}>
            {value
              ? getDefaultValue()
              : placeholder
                ? placeholder
                : 'Select Option'}
          </Text>
        </View>


        <Icon name="downcircle" color={'#FFFFFF'} type="antdesign" size={16} />
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        onRequestClose={() => setIsOpen(false)}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0f1010c4',
            position: 'relative',
          }}>
          <View style={styles.modalBg}>
            <Text style={[styles.text, { marginBottom: 10 }]}>
              {placeholder ? placeholder : 'Select Option'}
            </Text>
            <FlatList
              keyExtractor={(_, key) => key.toString()}
              data={ontions}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  style={styles.flatListItem}
                  onPress={() => {
                    onChange(item.value, index);
                    setIsOpen(false);
                  }}>
                  <View style={{flexDirection: 'row', gap: 10}}>
                    <SvgUri
                      width="25"
                      height="25"
                      uri={item.image}
                    />
                    <Text
                      style={[
                        styles.text,
                        {
                          fontFamily: fontFamily.regular,
                        },
                        value &&
                        value == item.value && {
                          color: '#FFFFFF',
                          fontFamily: fontFamily.bold,
                        },
                      ]}>{`${item?.name ?? item?.label}`}</Text>

                  </View>

                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={{ position: 'absolute', top: 5, right: 5 }}
              onPress={() => setIsOpen(false)}>
              <Icon style={{ fontSize: 18 }} color={'#FFFFFF'} name="close" type="antdesign" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  dropdownInput: {
    // borderColor: '#909EB0',
    // borderWidth: 0.5,
    // marginHorizontal: 10,
    backgroundColor: '#1C1D23',
    height: 50,
    borderRadius: 8,
    marginBottom: 10,
    opacity: 1,
  },
  dropdownTxt: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: '#909EB0',
  },
  modalBg: {
    backgroundColor: '#1C1D23',
    width: '90%',
    maxHeight: '85%',
    alignSelf: 'center',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingTop: 8,
    marginTop: height * 0.07,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 4,
    position: 'relative',
    paddingVertical: 10,
  },
  text: {
    fontSize: 14,
    fontFamily: fontFamily.regular,
    color: '#FFFFFF'
  },
  flatListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    paddingVertical: 10,
    width: '100%',
  },
  defaultStyle: {
    marginHorizontal: 10,
    height: 50,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
