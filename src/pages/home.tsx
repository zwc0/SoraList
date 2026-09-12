import pkg from '../../package.json';
import usePage from '../hooks/usePage';
import NewItem from '../components/new-item';

// const initList = () =>
// 	tryParseJson<TListItem[]>(localStorage.getItem('shoppingList')) || [];

// const getCurrList = (indexArr: string[], list: TListItem[]) => {
// 	return !indexArr.length
// 		? list
// 		: indexArr.reduce((p, c) => {
// 				return p.find((l) => l.title === c)?.children ?? [];
// 			}, list);
// };


const Home = () => {
    const key = '';
    const {
        items
    } = usePage(key);

	return (
		<>
			<div class="flex flex-wrap gap-2 items-center mb-2">
				<h1 class="grow text-2xl text-center">Sora List</h1>
				{/* <label class={styles.btn}>
					<SvgArrowUpOnSquare class="h-6" />
					<input
						type="file"
						accept=".json"
						// onChange={importList}
						class="hidden"
					/>
				</label> */}
				{/* <Btn type="button" onClick={exportList}>
					<SvgArrowDownOnSquare class="h-6" />
				</Btn> */}
				{/* <Btn
					type="button"
					onClick={() => {
						navigator.clipboard.writeText(
							currList.map((x) => x.title).join('\n'),
						);
					}}
				>
					<SvgClipboard class="h-6" />
				</Btn> */}
				{/* <Settings /> */}
				{/* <ThemeToggle /> */}
			</div>
			<div class="text-sm">v{pkg.version}</div>
			{/* <div>
				{indexArr.length > 0 && (
					<button
						type="button"
						class="bg-blue-800 rounded-md p-1 px-2 mr-4 text-white"
						onClick={back}
					>
						Back
					</button>
				)}
				{indexArr.join(' - ')}
			</div> */}
			{/* <div ref={dragRef} className="grid divide-white divide-y gap-1">
				{currList.map((li) => (
					<ListItem
						className="pt-1"
						key={li.title}
						done={li.done}
						title={li.title}
						children={li.children}
						onClickTitle={onClickTitle}
						onChangeDone={onChangeDone}
						removeItem={removeItem}
						editTitle={editTitle}
					/>
				))}
			</div> */}
			<NewItem onSubmit={console.log} />
		</>
	);
};

export default Home;
