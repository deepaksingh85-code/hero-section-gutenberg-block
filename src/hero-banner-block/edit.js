import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';

import {
	TextControl,
	TextareaControl,
	Button,
} from '@wordpress/components';

import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {

	const {
		heading,
		subHeading,
		buttonText,
		buttonUrl,
		imageUrl,
	} = attributes;

	return (

		<div { ...useBlockProps() }>

			<h2>Hero Banner Settings</h2>

			<TextControl
				label="Heading"
				value={ heading }
				onChange={ ( value ) =>
					setAttributes({
						heading: value,
					})
				}
			/>

			<TextareaControl
				label="Sub Heading"
				value={ subHeading }
				onChange={ ( value ) =>
					setAttributes({
						subHeading: value,
					})
				}
			/>

			<TextControl
				label="Button Text"
				value={ buttonText }
				onChange={ ( value ) =>
					setAttributes({
						buttonText: value,
					})
				}
			/>

			<TextControl
				label="Button URL"
				value={ buttonUrl }
				onChange={ ( value ) =>
					setAttributes({
						buttonUrl: value,
					})
				}
			/>

			<MediaUploadCheck>

				<MediaUpload

					onSelect={ ( media ) =>

						setAttributes({
							imageUrl: media.url,
						})

					}

					allowedTypes={ [ 'image' ] }

					render={ ( { open } ) => (

						<Button
							variant="primary"
							onClick={ open }
						>

							Upload Banner Image

						</Button>

					) }

				/>

			</MediaUploadCheck>

			<hr />

			<div
				style={{
					padding: '40px',
					background: '#f5f5f5',
					textAlign: 'center',
					borderRadius: '8px',
				}}
			>

				{
					imageUrl && (

						<img
							src={ imageUrl }
							alt=""
							style={{
								width: '100%',
								maxHeight: '250px',
								objectFit: 'cover',
								marginBottom: '20px',
							}}
						/>

					)
				}

				<h1>{ heading }</h1>

				<p>{ subHeading }</p>

				<button>
					{ buttonText }
				</button>

			</div>

		</div>

	);

}