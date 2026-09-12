import { ButtonHTMLAttributes, HTMLAttributes } from 'preact';
import { styles } from '../../constants';

export default function Btn({
	...props
}: ButtonHTMLAttributes) {
	return <button class={styles.btn} {...props}></button>;
}
