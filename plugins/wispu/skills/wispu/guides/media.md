# Brand Kit and images

The Brand Kit is the visual identity every image, carousel and video starts
from.

- `get_media_brand_kit` reads its colours, fonts, handle and logos. Change
  the colours, fonts and handle with
  `update_media_brand_kit(expected_updated_at, colors, font_pair, fonts, handle, show_slide_numbers, note)`,
  passing the `updatedAt` you read as `expected_updated_at`. Show the person
  the values first. Only a person uploads the logos, in Wispu.
- `list_media_images(include)` lists the Brand's uploaded files and finished
  AI images, each with a one-hour preview link. People upload files in Wispu.

For the photos and videos of a post, see [Editor](editor.md).
