import { useState } from "preact/hooks";
import Btn from "./common/btn";

const NewItem = ({
    onSubmit
}) => {
    const [title, setTitle] = useState('');

    return (
        <form className="flex gap-4 pt-2" onSubmit={onSubmit}>
				<textarea
					// ref={refInputAdd}
					class="grow h-8 border border-blue-800 rounded-md text-black"
					value={title}
					onChange={({ currentTarget }) => {
						setTitle(currentTarget.value);
					}}
				/>
				<Btn type="submit" disabled={!title}>
					{/* <SvgPlusCircle /> */}
				</Btn>
			</form>
    );
}

export default NewItem;
