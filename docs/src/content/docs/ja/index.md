---
title: Charites - ドキュメンテーション
description: これは、ベクタータイルを簡単にスタイル設定するアプリケーション、Charitesの完全なドキュメントです。
---

- **日付:** 2024-08-23
- **コピーライト:** CC-BY-SA
- **組織:** 国連ベクトルタイルツールキット
- **バージョン:** 2.1.0
- **アブストラクト:** これは、ベクタータイルを簡単にスタイル設定するアプリケーション、Charitesの完全なドキュメントです。

An easy, intuitive, and efficient command-line tool for writing vector map styles compatible with the [MapLibre](https://maplibre.org/maplibre-style-spec/) Style Specification in YAML.
With YAML format's readability, JSON compiler, linter, and live style viewer on a local browser, you can simplify your map styling workflow.

:::note
ギリシャ神話に登場する [Charites](https://en.wikipedia.org/wiki/Charites) は、魅力、美、人間の創造性を司る3人の女神です。アーティストにとどまらず、技術を志す人々にも創造力を吹き込むために崇拝されたと考えられています。
:::

## 機能

- ゼロからプロジェクトを立ち上げるか、既存の `style.json` ファイルを変換して、YAML スタイルファイルを生成します。
- シンプルなYAMLフォーマットでスタイルを記述します。
- `!!inc/file <relative-path-to-the-file>` を使用して、レイヤーのグループを複数のファイルに分割することで、見やすく、管理しやすくなります。
- `$backgroundColor` や `$waterColor` などの変数を使用して、効率的にスタイルを設定します。
- フォーマットリンターを使用したYAML を 1 つの style.json ファイルにコンパイルします。
- `charites serve <source>` を実行することで、ブラウザ上で変更を加えながら、リアルタイムにスタイルをプレビューすることができます。

## コンテンツ

- [Charitesのインストール](./install.html)
- [使い方](./usage.html)
- [開発](./development.html)

## 翻訳

ドキュメントはいくつかの言語に翻訳されています。ページ上部の言語の選択から切り替えられます。

もし翻訳に間違いがありましたら、[unvt/charites](https://github.com/unvt/charites) にプルリクエストを送って翻訳の改善のお手伝いをしていただけると助かります。
