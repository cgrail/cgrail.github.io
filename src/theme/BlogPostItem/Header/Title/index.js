import React from 'react';
import Link from '@docusaurus/Link';
import Title from '@theme-original/BlogPostItem/Header/Title';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

/**
 * Shows the `icon` of a post, an image path or an emoji, beside its title.
 * Lists also show the `cover` image. The post page does not, because the text there has the image.
 */
export default function TitleWithImages(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {icon, cover} = metadata.frontMatter;
  return (
    <>
      <div className="post-title">
        {icon && (icon.startsWith('/') ? <img src={icon} alt="" /> : <span className="emoji" aria-hidden="true">{icon}</span>)}
        <Title {...props} />
      </div>
      {cover && !isBlogPostPage && (
        <Link className="post-cover" to={metadata.permalink} tabIndex={-1} aria-hidden="true">
          <img src={cover} alt="" loading="lazy" />
        </Link>
      )}
    </>
  );
}
